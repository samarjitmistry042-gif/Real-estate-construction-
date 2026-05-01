import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Building2 } from "lucide-react";
import { cn } from "../../lib/utils";
import { COMPANIES } from "../../lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Our Main Divisions", path: "/divisions" },
    { name: "Hospitality", path: "/company/sk-international-hotel-and-resort" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Leadership", path: "/leadership" },
    { name: "Culture", path: "/culture" },
    { name: "Career", path: "/career" },
    { name: "Login", path: "/login" },
    { name: "Appointment", path: "/appointment" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5",
        isScrolled
          ? "bg-primary-black/95 backdrop-blur-md py-4 shadow-lg shadow-black/50"
          : "bg-primary-black py-6",
      )}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary-gold flex items-center justify-center rounded-sm clip-diagonal group-hover:bg-primary-gold-light transition-colors">
            <Building2 className="text-primary-black w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className="font-brand text-2xl font-bold leading-tight tracking-wide text-primary-gold">
              Real Estate Construction
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "text-sm font-medium tracking-wide transition-colors",
                location.pathname === link.path
                  ? "text-primary-gold"
                  : "text-gray-300 hover:text-primary-gold",
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-5 py-2 bg-primary-gold text-primary-black font-semibold text-sm hover:bg-primary-gold-light transition-colors shrink-0"
          >
            Start Project
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          className="xl:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isMobileMenuOpen && (
        <div className="xl:hidden absolute top-full left-0 right-0 bg-primary-black border-t border-white/10 p-6 flex flex-col gap-2 shadow-xl h-[calc(100vh-80px)] overflow-y-auto">
          {/* Links */}
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-serif text-gray-300 hover:text-primary-gold"
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
