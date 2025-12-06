from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import candles, analysis, ai

app = FastAPI(title="AI Stock Analyzer Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # for testing; restrict later
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(candles.router, prefix="/candles", tags=["candles"])
app.include_router(analysis.router, prefix="/analysis", tags=["analysis"])
app.include_router(ai.router, prefix="/ai", tags=["ai"])

@app.get("/")
def root():
    return {"status": "ok", "message": "AI Stock Analyzer Backend Running"}
