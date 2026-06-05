import { useEffect, useState } from "react";
import axios from "axios";

function History({ refresh }) {
  const [history, setHistory] = useState([]);

  const fetchHistory = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/history"
      );

      setHistory(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, [refresh]);

  return (
    <div className="bg-slate-900 mt-8 p-8 rounded-3xl border border-slate-800">

      <h2 className="text-2xl font-bold mb-5">
        Prediction History
      </h2>

      <div className="overflow-x-auto">

        <table className="w-full">

          <thead>
            <tr className="border-b border-slate-700">
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Review</th>
              <th className="p-3 text-left">Prediction</th>
              <th className="p-3 text-left">Date</th>
            </tr>
          </thead>

          <tbody>

            {history.map((item) => (
              <tr
                key={item.id}
                className="border-b border-slate-800"
              >
                <td className="p-3">
                  {item.id}
                </td>

                <td className="p-3">
                  {item.message}
                </td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full ${
                      item.prediction === "Positive"
                        ? "bg-green-500"
                        : "bg-red-500"
                    }`}
                  >
                    {item.prediction}
                  </span>
                </td>

                <td className="p-3">
                  {item.created_at}
                </td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </div>
  );
}

export default History;