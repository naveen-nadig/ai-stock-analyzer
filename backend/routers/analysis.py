from fastapi import APIRouter, Query
from typing import Literal
from services.fetch_data import get_ohlcv_synthetic
from services.indicators import apply_indicators
from services.patterns import detect_patterns
from services.support_resistance import detect_zones

router = APIRouter()

Timeframe = Literal["1m", "5m", "1h", "4h"]

@router.get("/{symbol}")
def analyze_symbol(
    symbol: str,
    timeframe: Timeframe = Query("5m"),
    limit: int = Query(200, ge=50, le=1000),
):
    df = get_ohlcv_synthetic(symbol, timeframe, limit)
    df = apply_indicators(df)
    df = detect_patterns(df)
    supports, resistances = detect_zones(df)

    latest = df.iloc[-1].to_dict()

    return {
        "symbol": symbol.upper(),
        "timeframe": timeframe,
        "latest": latest,
        "supports": supports,
        "resistances": resistances,
    }
