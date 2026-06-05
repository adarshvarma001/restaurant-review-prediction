import { useState } from "react";
import PredictionForm from "../components/PredictionForm";
import History from "../components/History";

function App() {
  const [refresh, setRefresh] = useState(false);

  const refreshHistory = () => {
    setRefresh((prev) => !prev);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10">
          <h1 className="text-5xl font-bold">
            Restaurant Review Analyzer
          </h1>

          <p className="text-slate-400 mt-3">
            NLP Sentiment Analysis using SVM
          </p>
        </div>

        <PredictionForm onPrediction={refreshHistory} />

        <History refresh={refresh} />

      </div>
    </div>
  );
}

export default App;