import pandas as pd

try:
    import talib
except Exception:  # pragma: no cover
    talib = None

def detect_patterns(df: pd.DataFrame) -> pd.DataFrame:
    if talib is None:
        # Fallback: no patterns if TA-Lib is not installed
        df["engulf"] = 0
        df["doji"] = 0
        df["hammer"] = 0
        return df

    o, h, l, c = df.open.values, df.high.values, df.low.values, df.close.values
    df["engulf"] = talib.CDLENGULFING(o, h, l, c)
    df["doji"] = talib.CDLDOJI(o, h, l, c)
    df["hammer"] = talib.CDLHAMMER(o, h, l, c)
    return df
