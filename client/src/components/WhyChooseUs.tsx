import { Card } from "@/components/ui/card";
import { Sparkles, Leaf, Zap, Shield } from "lucide-react";

const benefits = [
  {
    icon: Sparkles,
    title: "Профессиональное оборудование",
    description: "Современные технологии глубокой чистки мебели",
  },
  {
    icon: Leaf,
    title: "Экологичные средства",
    description: "Безопасные для здоровья и гипоаллергенные составы",
  },
  {
    icon: Zap,
    title: "Быстрый выезд",
    description: "Приедем в течение 2 часов после вашего звонка",
  },
  {
    icon: Shield,
    title: "Гарантия качества",
    description: "100% гарантия на все виды выполненных работ",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-5xl mb-4">Почему Выбирают Нас</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Мы заботимся о вашей мебели как о своей собственной
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <Card
                key={index}
                className="p-6 text-center hover-elevate transition-all"
                data-testid={`card-benefit-${index}`}
              >
                <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-chart-2" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
