export default function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 text-sm text-gray-400">
      <div className="mx-auto max-w-7xl px-4 flex items-center justify-between">
        <p>
          © 2025 <span className="font-medium text-white">Assim VS</span>. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a
            className="hover:text-white transition"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="hover:text-white transition"
            href=""
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="hover:text-white transition"
            href="#top"
          >
            Top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
