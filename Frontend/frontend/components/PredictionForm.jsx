import { useState } from "react";
import axios from "axios";

function PredictionForm({ onPrediction }) {
  const [review, setReview] = useState("");
  const [prediction, setPrediction] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePredict = async () => {
    if (!review.trim()) {
      alert("Please enter a review");
      return;
    }

    try {
      setLoading(true);

      const response = await axios.post(
        "http://localhost:5000/predict",
        {
          review: review,
        }
      );

      setPrediction(response.data.prediction);

      if (onPrediction) {
        onPrediction();
      }

      setReview("");
    } catch (error) {
      console.error(error);
      alert("Backend connection failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-lg">

      <h2 className="text-2xl font-bold mb-4">
        Enter Review
      </h2>

      <textarea
        rows="5"
        value={review}
        onChange={(e) => setReview(e.target.value)}
        placeholder="Type restaurant review..."
        className="w-full p-4 rounded-xl bg-slate-800 border border-slate-700 outline-none"
      />

      <button
        onClick={handlePredict}
        className="mt-4 px-6 py-3 bg-green-500 hover:bg-green-600 rounded-xl font-semibold"
      >
        {loading ? "Predicting..." : "Predict"}
      </button>

      {prediction && (
        <div className="mt-6">
          <h3 className="text-lg font-bold mb-2">
            Prediction Result
          </h3>

          <span
            className={`px-5 py-2 rounded-full font-bold ${
              prediction === "Positive"
                ? "bg-green-500"
                : "bg-red-500"
            }`}
          >
            {prediction}
          </span>
        </div>
      )}
    </div>
  );
}

export default PredictionForm;