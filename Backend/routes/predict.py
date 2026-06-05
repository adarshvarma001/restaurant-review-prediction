from flask import Blueprint, request, jsonify
from services.predictor import predict_sentiment
from services.db_service import save_prediction

predict_bp = Blueprint("predict", __name__)


@predict_bp.route("/predict", methods=["POST"])
def predict():

    data = request.get_json()

    review = data.get("review")

    if not review:
        return jsonify({
            "error": "Review is required"
        }), 400

    prediction = predict_sentiment(review)

    save_prediction(review, prediction)

    return jsonify({
        "review": review,
        "prediction": prediction
    })