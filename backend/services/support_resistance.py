import pandas as pd

def detect_zones(df: pd.DataFrame):
    supports = []
    resistances = []
    lows = df["low"].values
    highs = df["high"].values

    for i in range(2, len(df) - 2):
        if lows[i] < lows[i-1] and lows[i] < lows[i+1]:
            supports.append(round(float(lows[i]), 2))
        if highs[i] > highs[i-1] and highs[i] > highs[i+1]:
            resistances.append(round(float(highs[i]), 2))

    supports = sorted(list(set(supports)))[:5]
    resistances = sorted(list(set(resistances)))[:5]
    return supports, resistances
