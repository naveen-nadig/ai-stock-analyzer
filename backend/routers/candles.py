from fastapi import APIRouter, Query
from typing import List, Literal
from services.fetch_data import get_ohlcv_synthetic

router = APIRouter()

Timeframe = Literal["1m", "5m", "1h", "4h"]

@router.get("/{symbol}")
def get_candles(
    symbol: str,
    timeframe: Timeframe = Query("5m"),
    limit: int = Query(200, ge=10, le=1000),
):
    """Return synthetic OHLCV for testing.
    Later, replace with real broker data.
    """
    df = get_ohlcv_synthetic(symbol, timeframe, limit)
    return {
        "symbol": symbol.upper(),
        "timeframe": timeframe,
        "candles": df.to_dict(orient="records"),
    }
