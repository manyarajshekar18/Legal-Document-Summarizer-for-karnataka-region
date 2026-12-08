import csv
import os
import re
from functools import lru_cache

from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import Pipeline

DATASET_PATH = os.path.join(os.path.dirname(os.path.dirname(__file__)), "dataset", "clause_dataset.csv")


@lru_cache(maxsize=1)
def _model():
    texts, labels = [], []
    with open(DATASET_PATH, "r", encoding="utf-8") as f:
        for row in csv.DictReader(f):
            texts.append(row["text"])
            labels.append(row["label"])
    model = Pipeline([
        ("tfidf", TfidfVectorizer(ngram_range=(1, 2), lowercase=True, sublinear_tf=True)),
        ("classifier", LogisticRegression(max_iter=1200, class_weight="balanced"))
    ])
    model.fit(texts, labels)
    return model


def _split_candidate_clauses(text):
    lines = [x.strip() for x in text.splitlines() if x.strip()]
    candidates = []
    current = []
    for line in lines:
        if re.match(r"^(section|article|clause|chapter|\d+(?:\.\d+)*[.)]?)\b", line, re.I) and current:
            candidates.append(" ".join(current))
            current = []
        current.append(line)
        if len(" ".join(current)) >= 500:
            candidates.append(" ".join(current))
            current = []
    if current:
        candidates.append(" ".join(current))
    return [c for c in candidates if len(c) >= 30]


def classify_clauses(text):
    candidates = _split_candidate_clauses(text)
    if not candidates:
        candidates = [text[:3000]] if text.strip() else []
    model = _model()
    results = []
    for candidate in candidates:
        probabilities = model.predict_proba([candidate])[0]
        classes = model.named_steps["classifier"].classes_
        best = probabilities.argmax()
        results.append({
            "text": candidate,
            "category": classes[best],
            "confidence": round(float(probabilities[best]), 4)
        })
    return results
