import os
import requests
from datetime import timedelta
import datetime

def get_articles():
    news_api_key = os.environ["API_KEY"]
    BASE_URL = "https://newsapi.org/v2/everything"

    today = datetime.datetime.today()
    tweightdaysago = today - timedelta(days=28)
    today = today.date().isoformat()
    tweightdaysago = tweightdaysago.date().isoformat()
    
    terms = ["inflation", "interest rates", "recession", "market volatility"]
    articles = []
    
    for term in terms:
        params = {
            "q": term,
            "searchIn": "title",
            "from": tweightdaysago,
            "to": today,
            "language": "en",
            "apiKey": news_api_key,
        }

        response = requests.get(BASE_URL, params=params)
        term_articles = response.json()["articles"]
        
        articles.extend(term_articles)
    
    return articles