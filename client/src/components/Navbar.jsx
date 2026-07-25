import { Link, NavLink } from "react-router-dom";
import { ShieldCheck } from "lucide-react";

export default function Navbar() {
  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md transition ${
      isActive
        ? "text-blue-600 font-semibold"
        : "text-gray-600 hover:text-blue-600"
    }`;

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold text-blue-600"
        >
          <ShieldCheck size={28} />
          PhishGuard
        </Link>

        <div className="flex items-center gap-4">
          <NavLink to="/" className={navLinkClass}>
            Home
          </NavLink>

          <NavLink to="/scan" className={navLinkClass}>
            Scan
          </NavLink>

          <NavLink to="/history" className={navLinkClass}>
            History
          </NavLink>

          <NavLink to="/assistant" className={navLinkClass}>
    AI Assistant
</NavLink>
<NavLink to="/learn" className={navLinkClass}>
  Learn
</NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

        </div>
      </div>
    </nav>
  );
}