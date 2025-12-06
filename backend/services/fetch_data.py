from datetime import datetime, timedelta
import pandas as pd
import math
import random

def get_ohlcv_synthetic(symbol: str, timeframe: str, limit: int) -> pd.DataFrame:
    """Generate synthetic OHLCV for testing.

    Later, replace with real API calls to Upstox / Angel One.
    """
    now = datetime.utcnow()
    if timeframe == "1m":
        delta = timedelta(minutes=1)
    elif timeframe == "5m":
        delta = timedelta(minutes=5)
    elif timeframe == "1h":
        delta = timedelta(hours=1)
    else:
        delta = timedelta(hours=4)

    times = [now - i * delta for i in range(limit)][::-1]
    base_price = 100 + random.random() * 50
    rows = []
    for i, t in enumerate(times):
        angle = i / 10.0
        price = base_price + 5 * math.sin(angle) + random.uniform(-1, 1)
        high = price + random.uniform(0.2, 1.0)
        low = price - random.uniform(0.2, 1.0)
        open_ = price + random.uniform(-0.5, 0.5)
        close = price + random.uniform(-0.5, 0.5)
        volume = random.randint(1000, 100000)
        rows.append(
            {
                "time": t.isoformat(),
                "open": round(open_, 2),
                "high": round(high, 2),
                "low": round(low, 2),
                "close": round(close, 2),
                "volume": volume,
            }
        )
    df = pd.DataFrame(rows)
    return df
