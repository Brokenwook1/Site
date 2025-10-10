import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const gallery = [
  { before: "Диван с пятнами", after: "Идеально чистый диван", category: "Диван" },
  { before: "Загрязненный ковер", after: "Свежий ковер", category: "Ковер" },
  { before: "Пятна на кресле", after: "Обновленное кресло", category: "Кресло" },
  { before: "Грязный матрас", after: "Чистый матрас", category: "Матрас" },
];

export default function BeforeAfter() {
  return (
    <section id="gallery" className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-5xl mb-4">Наши Работы</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Результаты говорят сами за себя — посмотрите на преображение мебели
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {gallery.map((item, index) => (
            <Card key={index} className="overflow-hidden" data-testid={`card-gallery-${index}`}>
              <div className="grid grid-cols-2">
                <div className="relative aspect-square bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center p-8">
                  <div className="absolute top-3 left-3">
                    <Badge variant="secondary" className="text-xs">До</Badge>
                  </div>
                  <p className="text-center text-muted-foreground text-sm">{item.before}</p>
                </div>
                <div className="relative aspect-square bg-gradient-to-br from-chart-2/20 to-primary/10 flex items-center justify-center p-8">
                  <div className="absolute top-3 left-3">
                    <Badge className="text-xs bg-chart-2">После</Badge>
                  </div>
                  <p className="text-center font-medium text-sm">{item.after}</p>
                </div>
              </div>
              <div className="p-4 border-t">
                <p className="text-sm font-medium text-center">{item.category}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            className="text-primary font-medium hover-elevate px-4 py-2 rounded-md"
            data-testid="link-view-all"
            onClick={() => console.log("View all works clicked")}
          >
            Посмотреть все работы →
          </button>
        </div>
      </div>
    </section>
  );
}
