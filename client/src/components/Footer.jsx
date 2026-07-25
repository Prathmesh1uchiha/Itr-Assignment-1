export default function Footer() {
  return (
    <footer className="border-t bg-white mt-20">
      <div className="max-w-6xl mx-auto px-5 py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} PhishGuard. Built for Hackathon.
      </div>
    </footer>
  );
}