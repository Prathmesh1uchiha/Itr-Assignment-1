import { useState } from "react";

export default function ScanForm({ onScan, loading }) {
  const [url, setUrl] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!url.trim()) {
      alert("Please enter a URL.");
      return;
    }

    onScan(url);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-6"
    >
      <label className="block font-semibold mb-2">
        Website URL
      </label>

      <input
        type="url"
        placeholder="https://example.com"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
      />

      <button
        className="mt-5 w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
      >
        {loading ? "Analyzing..." : "Analyze URL"}
      </button>
    </form>
  );
}