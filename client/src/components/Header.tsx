import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-sm shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-display font-bold text-lg">ХМ</span>
            </div>
            <div>
              <h1 className="font-display font-bold text-lg leading-none">ЧистоДом</h1>
              <p className="text-xs text-muted-foreground">Химчистка мебели</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => scrollToSection("services")}
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md"
              data-testid="link-services"
            >
              Услуги
            </button>
            <button
              onClick={() => scrollToSection("pricing")}
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md"
              data-testid="link-pricing"
            >
              Цены
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md"
              data-testid="link-gallery"
            >
              Наши работы
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium hover-elevate px-3 py-2 rounded-md"
              data-testid="link-contact"
            >
              Контакты
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:+79991234567"
              className="hidden sm:flex items-center gap-2 text-sm font-semibold text-primary"
              data-testid="link-phone"
            >
              <Phone className="w-4 h-4" />
              +7 (999) 123-45-67
            </a>
            <Button
              onClick={() => scrollToSection("contact")}
              className="font-medium"
              data-testid="button-order"
            >
              Заказать
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
