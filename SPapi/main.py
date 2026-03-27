from http.client import HTTPException
import json
import os
from newsapi import get_articles
from compute_trend import compute_close_ratio_col, compute_trend_col
from datatransform import to_daily, to_monthly, to_weekly
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import redis
from datetime import datetime, timedelta
import yfinance as yf
import pandas as pd
import joblib
import numpy as np
import re

redis_connection_string = os.environ["REDIS_CONNECTION_STRING"]
pattern = r"host=(.*?)\s+port=(.*)$"
match = re.search(pattern, redis_connection_string)
redis_host = match.group(1)
redis_port = match.group(2)
    
# r = redis.Redis(host="redis-cache", port=6379, db=0, decode_responses=True)
r = redis.Redis(host=redis_host, port=redis_port, db=0, decode_responses=True)


app = FastAPI()
0
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # specific origins (use ["*"] to allow all)
    allow_credentials=True,
    allow_methods=["*"],  # allow all HTTP methods
    allow_headers=["*"],  # allow all headers
)


@app.get("/")
def home():
    return "YOU GOT ME!"


bundle = joblib.load("/app/SP500Model.pkl")
model = bundle["model"]
features = bundle["features"]

sp500 = yf.Ticker("^GSPC")
sp500 = sp500.history(period="max")
sp500 = sp500.loc["1990-01-01":].copy()
sp500 = sp500.drop(columns=["Stock Splits"])

sp500["Tomorrow"] = sp500["Close"].shift(-1)
sp500["Target"] = (sp500["Close"] < sp500["Tomorrow"]).astype(int)

see = yf.Ticker("000001.SS")
see = see.history(period="max")

tech_stock_names = [
    "NVDA",
    "MSFT",
    "AAPL",
    "AMZN",
    "META",
    "GOOGL",
    "TSLA",
]  # Decided to go for tech companies that contribute more to the total weight if the index, roughly 30%
tech_stock_close_data = yf.download(tech_stock_names, period="max")

tech_stock_close_data = tech_stock_close_data.loc["1990-01-01":].copy()
tech_stock_close_data = tech_stock_close_data.dropna()
tech_stock_close_data = tech_stock_close_data["Close"]

RANGE_CONFIG = {
    "1D": {"days": 1, "res": "daily"},
    "5D": {"days": 5, "res": "daily"},
    "1M": {"days": 30, "res": "daily"},
    "6M": {"days": 180, "res": "daily"},
    "1Y": {"days": 365, "res": "daily"},
    "5Y": {"years": 5, "res": "weekly"},
    "10Y": {"years": 10, "res": "weekly"},
    "20Y": {"years": 20, "res": "monthly"},
    "ALL": {"res": "monthly"},
}


@app.get("/recent/marketnews")
def get_recent_market_news():
    
    today = datetime.today()
    today_string = today.date().isoformat()
    
    today_key = f"news_{today_string}"
    cached_news = r.get(today_key)
    
    if cached_news:
        print("got some cached news")
        return json.loads(cached_news)
    
    print("no cached news")
    
    articles = get_articles()
    
    term_to_mentions = {
        "Inflation": 0,
        "Interest Rates": 0,
        "Recession": 0,
        "Market Volatility": 0,
    }

    latest_inflation_news = {}
    latest_interest_news = {}
    latest_recession_news = {}
    latest_marketvol_news = {}
    
    for article in articles:
        article_title = article["title"].lower()
        article_image = article["urlToImage"]

        if "market" in article_title or "volatility" in article_title:
            term_to_mentions["Market Volatility"] += 1
            if article_image:
                latest_marketvol_news = article
        elif "inflation" in article_title:
            term_to_mentions["Inflation"] += 1
            if article_image:
                latest_inflation_news = article
        elif "recession" in article_title:
            term_to_mentions["Recession"] += 1
            if article_image:
                latest_recession_news = article
        else:
            term_to_mentions["Interest Rates"] += 1
            if article_image:
                latest_interest_news = article

    latest_inflation_news = {
        "Title": latest_inflation_news["title"],
        "Link": latest_inflation_news["url"],
        "ImageUrl": latest_inflation_news["urlToImage"],
    }
    latest_interest_news = {
        "Title": latest_interest_news["title"],
        "Link": latest_interest_news["url"],
        "ImageUrl": latest_interest_news["urlToImage"],
    }
    latest_recession_news = {
        "Title": latest_recession_news["title"],
        "Link": latest_recession_news["url"],
        "ImageUrl": latest_recession_news["urlToImage"],
    }
    latest_marketvol_news = {
        "Title": latest_marketvol_news["title"],
        "Link": latest_marketvol_news["url"],
        "ImageUrl": latest_marketvol_news["urlToImage"],
    }
    
    inflation_obj = { "Term" : "Inflation", "Mentions" : term_to_mentions["Inflation"], "News" : latest_inflation_news }
    interest_obj = { "Term" : "Interest", "Mentions" : term_to_mentions["Interest Rates"], "News" : latest_interest_news }
    recession_obj = { "Term" : "Recession", "Mentions" : term_to_mentions["Recession"], "News" : latest_recession_news }
    marketvol_obj = { "Term" : "Market Volatility", "Mentions" : term_to_mentions["Market Volatility"], "News" : latest_marketvol_news }

    news_array = [inflation_obj, interest_obj, recession_obj, marketvol_obj]
    
    r.set(today_key, json.dumps(news_array))
    
    return news_array
    
@app.get("/recent/techstocks")
def get_recent_tech_stocks():
    tech_stock_to_month_pct_change = []
    
    if tech_stock_close_data.empty:
        raise Exception("THIS IS FALSY APPARENTLY")

    for stock in tech_stock_names:
        stock_df = tech_stock_close_data[stock]
        one_month_ago_cl_val = stock_df.iloc[-30]
        today_cl_val = stock_df.iloc[-1]
        diff = today_cl_val - one_month_ago_cl_val
        pct_change = (diff / one_month_ago_cl_val) * 100
        tech_stock_to_month_pct_change.append({"name": stock, "value": pct_change})

    return tech_stock_to_month_pct_change


@app.get("/recent/closing/trends")
def get_recent_cr_and_trends():
    closing_ratios = {}
    trends = {}

    horizons = [2, 5, 60, 250, 1000]

    for horizon in horizons:
        cl_ratios_col = compute_close_ratio_col(sp500, horizon)
        trends_col = compute_trend_col(sp500, horizon)

        closing_ratios[horizon] = cl_ratios_col.iloc[-1].astype("float64")
        trends[horizon] = trends_col.iloc[-1].astype("float64")

    return {"Closing Ratios": closing_ratios, "Trends": trends}


@app.get("/recent")
def get_most_recent():
    return (
        sp500.drop(columns=["Target", "Tomorrow"])
        .tail(1)
        .astype(
            {
                "Open": "float64",
                "Close": "float64",
                "High": "float64",
                "Volume": "float64",
                "Low": "float64",
                "Dividends": "float64",
            }
        )
        .values.tolist()
    )


@app.get("/data/see")
def get_see_data():
    last_month_see = see.tail(30)
    last_month_see = last_month_see.dropna()
    
    return (
        last_month_see["Close"]
        .reset_index()
        .assign(Date=lambda d: d["Date"].astype("int64") // 10**6)
        .astype({"Date": "int64", "Close": "float64"})
        .values.tolist()
    )


@app.get("/data")
def get_data(range: str):
    
    if range not in RANGE_CONFIG:
        raise HTTPException(status_code=400, detail="Not valid Range")

    selected_range = RANGE_CONFIG[range]

    df = sp500.drop(
        columns=["Open", "High", "Low", "Volume", "Dividends", "Tomorrow", "Target"]
    )

    if selected_range["res"] == "daily":
        df = to_daily(df)
    if selected_range["res"] == "weekly":
        df = to_weekly(df)
    if selected_range["res"] == "monthly":
        df = to_monthly(df)

    if "days" in selected_range:
        df = df.tail(selected_range["days"])
    if "years" in selected_range:
        df = df.tail(selected_range["years"] * 52)

    return df.astype({"Date": "int64", "Close": "float64"}).values.tolist()


@app.get("/predict")
def get_prediction():

    sp500_copy = sp500.copy()

    today = datetime.today()
    today_string = today.date().isoformat()

    row_name = f"prediction_{today_string}"

    cached_prediction = r.get(row_name)

    if cached_prediction:
        print("returned cached prediction")
        return json.loads(cached_prediction)

    print("no cached predictions")
    horizons = [2, 5, 60, 250, 1000]

    for horizon in horizons:
        sp500_copy[f"Close_Ratio_{horizon}"] = compute_close_ratio_col(
            sp500_copy, horizon
        )
        sp500_copy[f"Trend_{horizon}"] = compute_trend_col(sp500_copy, horizon)

    sp500_copy = sp500_copy.dropna()

    sp500_copy.index = pd.to_datetime(sp500_copy.index).date

    see_copy = see.copy()
    pd.to_datetime(see_copy.index).date

    five_day_rolling_averages = see_copy["Close"].rolling(window=5).mean()

    sp500_copy["SEE_5_day_pct"] = (
        (see_copy["Close"] - five_day_rolling_averages)
        / five_day_rolling_averages
        * 100
    )

    new_predictors = []

    for stock_col in tech_stock_close_data.columns:
        sp500_copy[stock_col] = tech_stock_close_data[stock_col]
    if stock_col not in new_predictors:
        new_predictors += [stock_col]

    date_range = pd.date_range(start="1990-01-01", end=today, freq="D")

    date_to_term_df = pd.DataFrame(
        np.nan,
        index=date_range,
        columns=[
            "inflation_freq",
            "interest_rates_freq",
            "recession_freq",
            "market_volatility_freq",
        ],
    )

    tweightdaysago = today - timedelta(days=28)

    date_to_term_df.loc[
        tweightdaysago:today,
        [
            "inflation_freq",
            "interest_rates_freq",
            "recession_freq",
            "market_volatility_freq",
        ],
    ] = 0
    date_to_term_df.index.name = "date"

    articles = get_articles()

    for article in articles:

        article_date = article["publishedAt"][:10]
        article_title = article["title"].lower()

        if "market" in article_title or "volatility" in article_title:
            date_to_term_df.loc[article_date, "market_volatility_freq"] += 1
        elif "inflation" in article_title:
            date_to_term_df.loc[article_date, "inflation_freq"] += 1
        elif "recession" in article_title:
            date_to_term_df.loc[article_date, "recession_freq"] += 1
        else:
            date_to_term_df.loc[article_date, "interest_rates_freq"] += 1

    for term_col in date_to_term_df.columns:
        sp500_copy[term_col] = date_to_term_df[term_col]
        if term_col not in new_predictors:
            new_predictors += [term_col]

    today_row = sp500_copy.iloc[sp500_copy.shape[0] - 1]
    today_row = today_row.drop(
        [
            "Open",
            "High",
            "Low",
            "Close",
            "Volume",
            "Tomorrow",
            "Target",
            "Dividends",
        ]
    )
    
    today_row = today_row[features]
    today_row = today_row.to_frame().T

    prob_tomorrow_gt = model.predict_proba(today_row)[0, 0]
    
    prediction = {"Confidence" : prob_tomorrow_gt, "WillTomorrowIncrease" : bool(prob_tomorrow_gt >= 0.6)}
    
    r.set(row_name, json.dumps(prediction))
    
    return prediction
