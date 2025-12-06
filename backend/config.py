import os

API_NAME = "AI Stock Analyzer Backend"

# Later you can move DB_URL and secrets here
DB_URL = os.getenv("DATABASE_URL", "postgresql://user:pass@localhost:5432/ai_stock")
