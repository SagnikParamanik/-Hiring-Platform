import { useEffect, useState } from "react";

const sections = [
  { id: "features", label: "Features" },
  { id: "how", label: "How it Works" },
  { id: "pricing", label: "Pricing" },
  { id: "testimonials", label: "Reviews" },
  { id: "faq", label: "FAQ" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  /* Hide / show navbar on scroll */
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastScrollY && y > 80);
      setLastScrollY(y);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastScrollY]);

  /* Scroll spy */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-500 ease-out ${
        hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      {/* Glass container */}
      <div className="backdrop-blur-xl bg-slate-900/60 border-b border-white/10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16">

            {/* Logo */}
            <div
              onClick={() => scrollToSection("features")}
              className="text-xl font-bold text-white cursor-pointer transition-all duration-300 hover:scale-105 hover:drop-shadow-[0_0_10px_rgba(96,165,250,0.4)]"
            >
              Place<span className="text-blue-400">Candidate</span>
            </div>

            {/* Desktop menu */}
            <div className="hidden md:flex gap-8 text-sm">
              {sections.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="relative group transition-all duration-300"
                >
                  <span
                    className={`${
                      active === item.id
                        ? "text-white"
                        : "text-slate-400 group-hover:text-white"
                    }`}
                  >
                    {item.label}
                  </span>

                  {/* Underline animation */}
                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] w-full bg-white 
                    scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left
                    ${active === item.id ? "scale-x-100" : ""}`}
                  />
                </button>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:block">
              <button
                onClick={() => scrollToSection("pricing")}
                className="px-5 py-2 rounded-lg bg-blue-600/90 text-white font-semibold
                transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/40 active:scale-95"
              >
                Get Started
              </button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-white text-2xl transition-transform duration-300 hover:scale-110"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden backdrop-blur-xl bg-slate-900/80 border-b border-white/10
        transition-all duration-500 ease-out overflow-hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-4 text-slate-300">
          {sections.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`text-left transition-all duration-300 hover:translate-x-2 ${
                active === item.id ? "text-white" : "hover:text-white"
              }`}
            >
              {item.label}
            </button>
          ))}

          <button
            onClick={() => scrollToSection("pricing")}
            className="mt-4 px-5 py-2 rounded-lg bg-blue-600/90 text-white font-semibold
            transition-all duration-300 hover:scale-105 active:scale-95"
          >
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
}
