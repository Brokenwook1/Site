import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/20 via-background to-chart-2/10">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(210,85,45,0.1),transparent_50%)]"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_50%,rgba(145,65,45,0.1),transparent_50%)]"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display font-bold text-5xl md:text-6xl lg:text-7xl mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
          Профессиональная<br />Химчистка Мебели
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
          Вернем первозданную чистоту вашей мебели с гарантией качества и безопасными средствами
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button
            size="lg"
            className="text-base font-semibold px-8"
            onClick={() => scrollToSection("contact")}
            data-testid="button-order-cleaning"
          >
            Заказать Чистку
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-base font-semibold px-8 backdrop-blur-sm"
            onClick={() => scrollToSection("pricing")}
            data-testid="button-calculate-cost"
          >
            Рассчитать Стоимость
          </Button>
        </div>

        <div className="flex flex-wrap justify-center gap-6 md:gap-8">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-chart-2" />
            <span className="text-sm font-medium">5+ лет в Краснодаре</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-chart-2" />
            <span className="text-sm font-medium">1000+ довольных клиентов</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-chart-2" />
            <span className="text-sm font-medium">Гарантия результата</span>
          </div>
        </div>
      </div>
    </section>
  );
}
