from datetime import datetime, timedelta

def now_utc():
    return datetime.utcnow()

def minutes_ago(m):
    return now_utc() - timedelta(minutes=m)
