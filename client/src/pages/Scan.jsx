import { useState } from "react";
import ScanForm from "../components/ScanForm";
import ResultCard from "../components/ResultCard";
import api from "../services/api";

export default function Scan() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

const handleScan = async (url) => {
  console.log("Button clicked");
  console.log("URL:", url);

  try {
    setLoading(true);

    const res = await api.post("/api/scan", {
      url,
    });

    console.log("Success:", res.data);

    setResult({
      url,
      ...res.data,
    });
  } catch (err) {
    console.log("FULL ERROR:", err);
    console.log("RESPONSE:", err.response);
    console.log("DATA:", err.response?.data);

    alert("Failed to scan URL");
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