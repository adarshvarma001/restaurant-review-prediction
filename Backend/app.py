from flask import Flask
from flask_cors import CORS

from routes.predict import predict_bp
from routes.history import history_bp
from routes.stats import stats_bp

app = Flask(__name__)

CORS(app)

app.register_blueprint(predict_bp)
app.register_blueprint(history_bp)
app.register_blueprint(stats_bp)


@app.route("/")
def home():
    return {
        "message": "Restaurant Review Sentiment API Running"
    }


if __name__ == "__main__":
    app.run(debug=True)