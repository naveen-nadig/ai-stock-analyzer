import pandas as pd
import pandas_ta as ta

def apply_indicators(df: pd.DataFrame) -> pd.DataFrame:
    close = df["close"]
    df["ema20"] = ta.ema(close, length=20)
    df["ema50"] = ta.ema(close, length=50)
    df["rsi"] = ta.rsi(close, length=14)
    macd = ta.macd(close)
    if macd is not None and not macd.empty:
        df["macd"] = macd.iloc[:, 0]
        df["macd_signal"] = macd.iloc[:, 1]
        df["macd_hist"] = macd.iloc[:, 2]
    else:
        df["macd"] = df["macd_signal"] = df["macd_hist"] = None
    return df
