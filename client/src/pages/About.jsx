import {
  Shield,
  Brain,
  History,
  BookOpen,
  Search,
  Database,
  Globe,
} from "lucide-react";

export default function About() {
  const features = [
    {
      icon: <Shield size={32} />,
      title: "AI URL Scanner",
      text: "Analyze suspicious URLs in real time.",
    },
    {
      icon: <Brain size={32} />,
      title: "Cyber AI",
      text: "Ask cybersecurity questions instantly.",
    },
    {
      icon: <History size={32} />,
      title: "History",
      text: "Review previous scans anytime.",
    },
    {
      icon: <BookOpen size={32} />,
      title: "Learning Hub",
      text: "Improve your cybersecurity awareness.",
    },
  ];

  return (
    <div className="max-w-6xl mx-auto py-10 px-5">

      <h1 className="text-5xl font-bold text-center">
        About PhishGuard
      </h1>

      <p className="text-center text-gray-500 mt-5 max-w-3xl mx-auto">
        PhishGuard is an AI-powered cybersecurity platform
        designed to detect phishing websites, analyze
        suspicious URLs, educate users, and improve online
        safety.
      </p>

      <div className="grid md:grid-cols-2 gap-6 mt-14">
        {features.map((item) => (
          <div
            key={item.title}
            className="border rounded-xl p-6 shadow-sm hover:shadow-lg transition"
          >
            {item.icon}

            <h2 className="text-xl font-bold mt-3">
              {item.title}
            </h2>

            <p className="text-gray-600 mt-2">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-16">

        <h2 className="text-3xl font-bold">
          How It Works
        </h2>

        <div className="mt-8 space-y-4">

          <div>① User enters a URL</div>

          <div>↓</div>

          <div>② AI analyzes the URL</div>

          <div>↓</div>

          <div>③ Heuristic security checks</div>

          <div>↓</div>

          <div>④ Risk score generated</div>

          <div>↓</div>

          <div>⑤ Safety tips and explanation</div>

        </div>
      </section>

      <section className="mt-16">

        <h2 className="text-3xl font-bold">
          Technology Stack
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-6 gap-4 mt-8">

          <div className="border rounded-xl p-4 text-center">
            React
          </div>

          <div className="border rounded-xl p-4 text-center">
            Node.js
          </div>

          <div className="border rounded-xl p-4 text-center">
            Express
          </div>

          <div className="border rounded-xl p-4 text-center">
            Groq AI
          </div>

          <div className="border rounded-xl p-4 text-center">
            Supabase
          </div>

          <div className="border rounded-xl p-4 text-center">
            Tailwind CSS
          </div>

        </div>
      </section>

      <section className="mt-16">

        <h2 className="text-3xl font-bold">
          Future Scope
        </h2>

        <ul className="list-disc ml-6 mt-5 space-y-2">
          <li>Browser Extension</li>
          <li>Email Phishing Scanner</li>
          <li>QR Code Scanner</li>
          <li>Machine Learning Detection</li>
          <li>Community Threat Intelligence</li>
        </ul>

      </section>

    </div>
  );
}