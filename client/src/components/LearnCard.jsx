import { useState } from "react";

export default function LearnCard({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-white shadow rounded-xl p-5 mb-5">

      <div
        className="cursor-pointer flex justify-between items-center"
        onClick={() => setOpen(!open)}
      >
        <div>
          <h2 className="text-2xl font-semibold">
            {item.title}
          </h2>

          <p className="text-gray-600">
            {item.description}
          </p>
        </div>

        <span className="text-2xl">
          {open ? "▲" : "▼"}
        </span>
      </div>

      {open && (
        <div className="mt-5">

          <h3 className="font-bold mb-2">
            What is it?
          </h3>

          <p>{item.content.what}</p>

          <h3 className="font-bold mt-5">
            Common Signs
          </h3>

          <ul className="list-disc ml-6 mt-2">
            {item.content.signs.map((sign, index) => (
              <li key={index}>{sign}</li>
            ))}
          </ul>

          <h3 className="font-bold mt-5">
            Prevention Tips
          </h3>

          <ul className="list-disc ml-6 mt-2">
            {item.content.prevention.map((tip, index) => (
              <li key={index}>{tip}</li>
            ))}
          </ul>

        </div>
      )}

    </div>
  );
}