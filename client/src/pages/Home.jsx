import { Link } from "react-router-dom";
import { ShieldCheck, BrainCircuit, History, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16">

      {/* Hero */}

      <section className="text-center">

        <h1 className="text-5xl font-bold text-slate-800">
          Protect Yourself From
          <span className="text-blue-600"> Phishing</span>
        </h1>

        <p className="mt-5 text-lg text-slate-600 max-w-2xl mx-auto">
          Scan suspicious URLs instantly and receive a detailed security
          analysis with easy-to-understand explanations.
        </p>

        <Link
          to="/scan"
          className="inline-flex items-center gap-2 mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Scan a URL
          <ArrowRight size={18} />
        </Link>

      </section>

      {/* Features */}

      <section className="grid md:grid-cols-3 gap-6 mt-20">

        <div className="bg-white rounded-xl shadow p-6">

          <ShieldCheck className="text-blue-600" size={40} />

          <h2 className="font-semibold text-xl mt-4">
            Fast Detection
          </h2>

          <p className="text-slate-600 mt-2">
            Analyze suspicious links within seconds using our security engine.
          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <BrainCircuit className="text-blue-600" size={40} />

          <h2 className="font-semibold text-xl mt-4">
            AI Explanation
          </h2>

          <p className="text-slate-600 mt-2">
            Understand why a website is considered safe or suspicious.
          </p>

        </div>

        <div className="bg-white rounded-xl shadow p-6">

          <History className="text-blue-600" size={40} />

          <h2 className="font-semibold text-xl mt-4">
            Scan History
          </h2>

          <p className="text-slate-600 mt-2">
            Save previous scans and review them anytime.
          </p>

        </div>

      </section>

      {/* How It Works */}

      <section className="mt-24">

        <h2 className="text-3xl font-bold text-center">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-blue-600 text-lg">
              Step 1
            </h3>

            <p className="mt-3">
              Paste a suspicious website URL into the scanner.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-blue-600 text-lg">
              Step 2
            </h3>

            <p className="mt-3">
              Our detection engine checks multiple security indicators.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="font-bold text-blue-600 text-lg">
              Step 3
            </h3>

            <p className="mt-3">
              View your risk score, reasons, and AI-generated explanation.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}