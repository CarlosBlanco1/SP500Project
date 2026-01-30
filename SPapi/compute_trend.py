import numpy as np
from pandas import DataFrame

def compute_close_ratio_col(df: DataFrame, time_frame : int):
    if 'Close' not in list(df.columns):
        raise Exception("Close column doesn't exist!")
    
    return df['Close'] / df['Close'].rolling(time_frame).mean()

def compute_trend_col(df: DataFrame, time_frame : int):
    if 'Target' not in list(df.columns):
        raise Exception("Target column doesn't exist!")
    
    return df.shift(1).rolling(time_frame).sum()['Target']