import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-teal-950 py-12">
      <div className="container-site">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Image
            src="/logo.jpg"
            alt="Bolos Accounting"
            width={160}
            height={56}
            className="h-10 w-auto object-contain brightness-0 invert opacity-40"
          />
          <div className="flex flex-col md:flex-row items-center gap-4 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            <span>© {new Date().getFullYear()} Bolos Accounting</span>
            <span className="hidden md:inline">·</span>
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
