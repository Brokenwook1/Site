import { Card } from "@/components/ui/card";
import { Sofa, Armchair, BedDouble, Layers, Car, Briefcase } from "lucide-react";

const services = [
  {
    icon: Sofa,
    title: "Диваны",
    description: "Глубокая чистка диванов любых типов и размеров",
    price: "от 2500 ₽",
  },
  {
    icon: Armchair,
    title: "Кресла",
    description: "Профессиональная чистка мягких кресел",
    price: "от 1500 ₽",
  },
  {
    icon: BedDouble,
    title: "Матрасы",
    description: "Удаление пятен и глубокая дезинфекция",
    price: "от 2000 ₽",
  },
  {
    icon: Layers,
    title: "Ковры",
    description: "Чистка ковров с вывозом и на дому",
    price: "от 300 ₽/м²",
  },
  {
    icon: Car,
    title: "Автомобильные сидения",
    description: "Химчистка салона автомобиля",
    price: "от 3000 ₽",
  },
  {
    icon: Briefcase,
    title: "Офисная мебель",
    description: "Чистка офисных кресел и диванов",
    price: "от 1800 ₽",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-5xl mb-4">Наши Услуги</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Профессиональная химчистка любой мебели с использованием современного оборудования
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="p-6 lg:p-8 hover-elevate cursor-pointer transition-all"
                data-testid={`card-service-${index}`}
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-xl mb-2">{service.title}</h3>
                <p className="text-muted-foreground mb-4">{service.description}</p>
                <p className="font-semibold text-lg text-primary" data-testid={`text-price-${index}`}>
                  {service.price}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
