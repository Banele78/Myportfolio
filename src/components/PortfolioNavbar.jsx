import { useState, useEffect } from "react";
import { Menu, X, Download } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const PortfolioNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.style.overflowY = "auto";
    };
  }, []);

  const toggleMobile = () => {
    setIsMobileOpen((prev) => {
      const next = !prev;

      if (next) {
        document.body.style.overflow = "hidden";
        window.scrollTo({ top: 0 });
      } else {
        document.body.style.overflow = "auto";
      }

      return next;
    });
  };

  const closeMobile = () => {
    setIsMobileOpen(false);
    document.body.style.overflowY = "auto";
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border/50 py-3"
          : "py-5"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        <a href="#" className="font-heading text-xl font-bold text-foreground">
          Banele<span className="text-primary">.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-300"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/BaneleCv.pdf"
              download="Banele Ndivhuwo Nhlapo CV"
              className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
            >
              <Download size={14} />
              Resume
            </a>
          </li>
        </ul>

        <button
          onClick={toggleMobile}
          className="md:hidden text-foreground z-50"
          aria-label={isMobileOpen ? "Close menu" : "Open menu"}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-background/98 backdrop-blur-xl transition-all duration-500 transform md:hidden ${
          isMobileOpen
            ? "opacity-100 translate-y-0 pointer-events-auto"
            : "opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        {navLinks.map((link) => (
          <a
            key={link.label}
            href={link.href}
            onClick={closeMobile}
            className="font-heading text-2xl font-semibold text-foreground hover:text-primary transition-colors duration-300"
          >
            {link.label}
          </a>
        ))}

        <a
          href="/BaneleCv.pdf"
          download="Banele Ndivhuwo Nhlapo CV"
          onClick={closeMobile}
          className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
        >
          <Download size={16} />
          Resume
        </a>
      </div>
    </nav>
  );
};

export default PortfolioNavbar;
