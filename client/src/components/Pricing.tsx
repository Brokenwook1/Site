import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const pricingItems = [
  {
    category: "Диваны",
    items: [
      { name: "2-местный диван", price: "2500 ₽" },
      { name: "3-местный диван", price: "3500 ₽" },
      { name: "Угловой диван", price: "от 4500 ₽" },
    ],
  },
  {
    category: "Кресла и стулья",
    items: [
      { name: "Мягкое кресло", price: "1500 ₽" },
      { name: "Офисное кресло", price: "1800 ₽" },
      { name: "Стул с обивкой", price: "800 ₽" },
    ],
  },
  {
    category: "Матрасы и ковры",
    items: [
      { name: "Матрас односпальный", price: "2000 ₽" },
      { name: "Матрас двуспальный", price: "3000 ₽" },
      { name: "Ковер (за м²)", price: "300 ₽" },
    ],
  },
];

export default function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById("contact");
    element?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="pricing" className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-5xl mb-4">Цены</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Прозрачные цены без скрытых платежей
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-8">
          {pricingItems.map((section, index) => (
            <Card key={index} className="p-6 lg:p-8" data-testid={`card-pricing-${index}`}>
              <h3 className="font-display font-semibold text-xl mb-6 pb-4 border-b">
                {section.category}
              </h3>
              <div className="space-y-4">
                {section.items.map((item, itemIndex) => (
                  <div key={itemIndex} className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-2 flex-1">
                      <Check className="w-4 h-4 text-chart-2 mt-1 flex-shrink-0" />
                      <span className="text-sm">{item.name}</span>
                    </div>
                    <span className="font-semibold text-sm whitespace-nowrap" data-testid={`text-price-item-${index}-${itemIndex}`}>
                      {item.price}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-6 lg:p-8 bg-primary/5 border-primary/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <p className="font-semibold text-lg mb-1">Точная стоимость после осмотра</p>
              <p className="text-muted-foreground text-sm">
                Окончательная цена зависит от степени загрязнения и типа материала
              </p>
            </div>
            <Button size="lg" onClick={scrollToContact} data-testid="button-call-estimator">
              Вызвать оценщика бесплатно
            </Button>
          </div>
        </Card>
      </div>
    </section>
  );
}
