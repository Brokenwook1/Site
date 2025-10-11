import { Facebook, Instagram, Phone, Mail } from "lucide-react";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="bg-card border-t py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-primary-foreground font-display font-bold text-lg">ХМ</span>
              </div>
              <div>
                <h3 className="font-display font-bold text-lg leading-none">ЧистоДом</h3>
                <p className="text-xs text-muted-foreground">Химчистка мебели</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4">
              Профессиональная химчистка мебели в Краснодаре с гарантией качества
            </p>
            <div className="flex gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover-elevate"
                data-testid="link-facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-muted flex items-center justify-center hover-elevate"
                data-testid="link-instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Услуги</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-sm text-muted-foreground hover-elevate px-2 py-1 rounded-md"
                  data-testid="footer-link-services"
                >
                  Химчистка диванов
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-sm text-muted-foreground hover-elevate px-2 py-1 rounded-md"
                  data-testid="footer-link-armchairs"
                >
                  Чистка кресел
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-sm text-muted-foreground hover-elevate px-2 py-1 rounded-md"
                  data-testid="footer-link-mattresses"
                >
                  Чистка матрасов
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("services")}
                  className="text-sm text-muted-foreground hover-elevate px-2 py-1 rounded-md"
                  data-testid="footer-link-carpets"
                >
                  Чистка ковров
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-semibold text-lg mb-4">Контакты</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-primary" />
                <a href="tel:+79991234567" className="hover-elevate px-2 py-1 rounded-md" data-testid="footer-link-phone">
                  +7 (999) 123-45-67
                </a>
              </li>
              <li className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-primary" />
                <a href="mailto:info@chistodom.ru" className="hover-elevate px-2 py-1 rounded-md" data-testid="footer-link-email">
                  info@chistodom.ru
                </a>
              </li>
              <li className="text-sm text-muted-foreground">
                г. Краснодар, ул. Красная, 123
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © 2024 ЧистоДом. Все права защищены.
          </p>
          <div className="flex gap-6">
            <a href="/admin" className="text-sm text-muted-foreground hover-elevate px-2 py-1 rounded-md" data-testid="footer-link-admin">
              Админ панель
            </a>
            <button className="text-sm text-muted-foreground hover-elevate px-2 py-1 rounded-md" data-testid="footer-link-privacy">
              Политика конфиденциальности
            </button>
            <button className="text-sm text-muted-foreground hover-elevate px-2 py-1 rounded-md" data-testid="footer-link-terms">
              Условия использования
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
