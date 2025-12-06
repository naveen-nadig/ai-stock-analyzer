from fastapi import APIRouter, Query
from typing import Literal
from services.fetch_data import get_ohlcv_synthetic
from services.indicators import apply_indicators
from services.ai_model import predict_probability

router = APIRouter()

Timeframe = Literal["1m", "5m", "1h", "4h"]

@router.get("/{symbol}")
def ai_score(
    symbol: str,
    timeframe: Timeframe = Query("5m"),
    limit: int = Query(200, ge=50, le=1000),
):
    df = get_ohlcv_synthetic(symbol, timeframe, limit)
    df = apply_indicators(df)
    score = predict_probability(df)
    return {
        "symbol": symbol.upper(),
        "timeframe": timeframe,
        "score": score,
    }
