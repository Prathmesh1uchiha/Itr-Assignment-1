export default function ResultCard({ result }) {
  if (!result) return null;

  const color =
    result.status === "High Risk"
      ? "text-red-600"
      : result.status === "Suspicious"
      ? "text-yellow-600"
      : "text-green-600";

  return (
    <div className="bg-white rounded-xl shadow p-6 mt-8">

      <h2 className="text-2xl font-bold mb-4">
        Scan Result
      </h2>

      <p>
        <strong>URL:</strong> {result.url}
      </p>

      <p className="mt-2">
        <strong>Status:</strong>{" "}
        <span className={color}>{result.status}</span>
      </p>

      <p className="mt-2">
        <strong>Risk Score:</strong> {result.score}%
      </p>
      {result.domainAge && (
  <p className="mt-2">
    <strong>Domain Age:</strong>{" "}
    {result.domainAge} days
  </p>
)}

     <div className="mt-6">
  <h3 className="font-semibold text-lg">
    Detection Evidence
  </h3>

  {result.positives?.length > 0 && (
    <>
      <h4 className="mt-3 text-green-600 font-semibold">
        Positive Checks
      </h4>

      <ul className="list-disc pl-5">
        {result.positives.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  )}

  {result.reasons?.length > 0 && (
    <>
      <h4 className="mt-5 text-red-600 font-semibold">
        Risk Factors
      </h4>

      <ul className="list-disc pl-5">
        {result.reasons.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </>
  )}
</div>

      {result.explanation && (
        <div className="mt-6">
          <h3 className="font-semibold text-lg">
            AI Explanation
          </h3>

          <p className="mt-2 text-gray-700">
            {result.explanation}
          </p>
        </div>
      )}

      {result.tips && result.tips.length > 0 && (
        <div className="mt-6">
          <h3 className="font-semibold text-lg">
            Safety Tips
          </h3>

          <ul className="list-disc pl-5 mt-2">
            {result.tips.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>
        </div>
      )}

    </div>
  );
}