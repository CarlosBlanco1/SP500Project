import pandas as pd

def to_daily(df : pd.DataFrame) -> pd.DataFrame:
    return (df['Close']
            .reset_index()
            .dropna()
            .assign(Date = lambda d : d['Date'].astype('int64') // 10**6 ))
    
def to_weekly(df : pd.DataFrame) -> pd.DataFrame:
    return (df
            .set_index(pd.to_datetime(df.index, unit='ms', utc=True))
            .resample("W-FRI")
            .last()['Close']
            .reset_index()
            .dropna()
            .assign(Date = lambda d : d['Date'].astype('int64') // 10**6 ))

def to_monthly(df : pd.DataFrame) -> pd.DataFrame:
    return (df
            .set_index(pd.to_datetime(df.index, unit='ms', utc=True))
            .resample("ME")
            .last()['Close']
            .reset_index()
            .dropna()
            .assign(Date = lambda d : d['Date'].astype('int64') // 10**6 ))