export default function Footer() {
  return (
    <footer className="bg-teal-950 py-12">
      <div className="container-site">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-white/80">
            <span className="font-display text-lg font-semibold tracking-tight">
              Bolos Accounting
            </span>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 text-xs" style={{ color: "rgba(255,255,255,0.65)" }}>
            <span>&copy; {new Date().getFullYear()} Bolos Accounting</span>
            <span className="hidden md:inline">&middot;</span>
            <span>
              Built by{" "}
              <a
                href="https://barkingstudio.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white/60 transition-colors"
              >
                Barking Studio
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
