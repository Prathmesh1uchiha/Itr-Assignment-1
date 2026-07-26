import { useEffect, useState } from "react";
import api from "../services/api";

export default function History() {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    const res = await api.get("/api/history");
    setHistory(res.data);
  };

  return (
    <div className="max-w-6xl mx-auto py-10">
      <h1 className="text-4xl font-bold mb-8">
        Scan History
      </h1>

      <table className="w-full border">
       <thead className="bg-gray-100">
  <tr>
    <th className="p-3 text-center">URL</th>
    <th className="p-3 text-center">Status</th>
    <th className="p-3 text-center">Risk</th>
    <th className="p-3 text-center">Date</th>
  </tr>
</thead>

        <tbody>
  {history.map((item) => (
    <tr key={item.id} className="border-t">
      <td className="p-3 text-center">{item.url}</td>
      <td className="p-3 text-center">{item.status}</td>
      <td className="p-3 text-center">{item.score}%</td>
      <td className="p-3 text-center">
        {new Date(item.created_at).toLocaleString()}
      </td>
    </tr>
  ))}
</tbody>
      </table>
    </div>
  );
}