import pickle
import os

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

vectorizer_path = os.path.join(BASE_DIR, "models", "vectorizer.pkl")
model_path = os.path.join(BASE_DIR, "models", "sentiment_model.pkl")

with open(vectorizer_path, "rb") as f:
    vectorizer = pickle.load(f)

with open(model_path, "rb") as f:
    model = pickle.load(f)


def predict_sentiment(review):

    review_vector = vectorizer.transform([review])

    prediction = model.predict(review_vector)[0]

    if prediction == 1:
        return "Positive"

    return "Negative"