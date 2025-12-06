import numpy as np
import pandas as pd

def predict_probability(df: pd.DataFrame):
    """Placeholder AI model.

    Later you can train XGBoost / LSTM and replace this.
    For now, returns a stable but random-ish score biased by trend.
    """
    # Simple trend proxy: last close vs ema20
    try:
        last = df.iloc[-1]
        close = last["close"]
        ema20 = last.get("ema20", close)
        diff = close - ema20
        base = 0.5 + max(min(diff / (abs(ema20) + 1e-6) * 2, 0.2), -0.2)
    except Exception:
        base = 0.5

    prob_bull = float(np.clip(base, 0.1, 0.9))
    prob_bear = float(np.clip(1 - prob_bull, 0.1, 0.9))
    prob_side = float(np.clip(1 - (prob_bull + prob_bear), 0.0, 0.2))

    return {
        "bullish": round(prob_bull, 2),
        "bearish": round(prob_bear, 2),
        "sideways": round(prob_side, 2),
    }
