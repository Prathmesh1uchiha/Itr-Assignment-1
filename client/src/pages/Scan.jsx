import { useState } from "react";
import ScanForm from "../components/ScanForm";
import ResultCard from "../components/ResultCard";
import api from "../services/api";

export default function Scan() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

const handleScan = async (url) => {
  console.log("Button clicked");
  console.log("Sending:", url);

  try {
    setLoading(true);

    const res = await api.post("/api/scan", { url });

    console.log("Response:", res.data);

    setResult({
      url,
      ...res.data,
    });
  } catch (err) {
    console.error("Axios error:", err);
    console.error("Status:", err.response?.status);
    console.error("Data:", err.response?.data);
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h1 className="text-4xl font-bold mb-8">
        URL Scanner
      </h1>

      <ScanForm
        onScan={handleScan}
        loading={loading}
      />

      <ResultCard result={result} />
    </div>
  );
}