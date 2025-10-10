import { Card } from "@/components/ui/card";
import { Phone, Search, Sparkles, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Phone,
    title: "Звонок",
    description: "Позвоните нам или оставьте заявку на сайте",
  },
  {
    icon: Search,
    title: "Оценка",
    description: "Мастер приедет и оценит объем работ",
  },
  {
    icon: Sparkles,
    title: "Чистка",
    description: "Профессиональная химчистка на месте",
  },
  {
    icon: CheckCircle,
    title: "Результат",
    description: "Наслаждайтесь чистой мебелью",
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-5xl mb-4">Как Мы Работаем</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Простой и понятный процесс от заявки до результата
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative" data-testid={`step-${index}`}>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-12 left-[60%] w-full h-0.5 bg-border -z-10"></div>
                )}
                <Card className="p-6 text-center relative hover-elevate transition-all">
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-display font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="w-16 h-16 rounded-full bg-chart-2/10 flex items-center justify-center mx-auto mb-4 mt-4">
                    <Icon className="w-8 h-8 text-chart-2" />
                  </div>
                  <h3 className="font-display font-semibold text-lg mb-2">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </Card>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
