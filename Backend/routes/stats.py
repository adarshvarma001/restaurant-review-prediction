from flask import Blueprint, jsonify
from services.db_service import get_stats

stats_bp = Blueprint("stats", __name__)


@stats_bp.route("/stats", methods=["GET"])
def stats():

    rows = get_stats()

    positive = 0
    negative = 0

    for sentiment, count in rows:

        if sentiment == "Positive":
            positive = count

        elif sentiment == "Negative":
            negative = count

    return jsonify({
        "positive": positive,
        "negative": negative,
        "total": positive + negative
    })