import json
import os

DATA_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "data", "karnataka_notifications.json")


def get_notifications(query=None):
    if not os.path.exists(DATA_PATH):
        return []
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        items = json.load(f)
    if not query:
        return items
    q = query.lower()
    return [x for x in items if q in json.dumps(x, ensure_ascii=False).lower()]
