from flask import Blueprint, jsonify
from services.db_service import get_history

history_bp = Blueprint("history", __name__)


@history_bp.route("/history", methods=["GET"])
def history():

    rows = get_history()

    result = []

    for row in rows:

        result.append({
            "id": row[0],
            "review": row[1],
            "prediction": row[2],
            "created_at": row[3]
        })

    return jsonify(result)