import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link } from "wouter";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Inicio", href: "#home" },
    { name: "Sobre Nosotros", href: "#about" },
    { name: "Menú", href: "#menu" },
    { name: "Galería", href: "#gallery" },
    { name: "Reseñas", href: "#reviews" },
    { name: "Contacto", href: "#contact" },
  ];

  const scrollToSection = (id: string) => {
    setIsOpen(false);
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300",
        scrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-2" : "bg-transparent py-4"
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="text-2xl font-serif font-bold text-primary">
          El Punto Vegano
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => scrollToSection(link.href)}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                scrolled ? "text-foreground" : "text-white"
              )}
            >
              {link.name}
            </button>
          ))}
          <Button
            onClick={() => scrollToSection("#reservations")}
            variant={scrolled ? "default" : "secondary"}
            className="rounded-full px-6"
          >
            Reservar
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-primary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} className={scrolled ? "text-foreground" : "text-white"} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-background border-b shadow-lg animate-in slide-in-from-top-5">
          <div className="flex flex-col p-4 space-y-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.href)}
                className="text-left text-lg font-medium text-foreground py-2 border-b border-muted last:border-0"
              >
                {link.name}
              </button>
            ))}
            <Button
              onClick={() => scrollToSection("#reservations")}
              className="w-full rounded-full"
            >
              Reservar Mesa
            </Button>
            <a href="tel:042367856" className="flex items-center justify-center gap-2 text-primary font-medium py-2">
              <Phone size={18} />
              Llamar ahora
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
