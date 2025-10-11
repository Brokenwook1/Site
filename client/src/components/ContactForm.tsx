import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, MapPin, Clock } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { InsertInquiry } from "@shared/schema";

export default function ContactForm() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    furnitureType: "",
    comment: "",
  });

  const createInquiryMutation = useMutation({
    mutationFn: async (data: InsertInquiry) => {
      const res = await apiRequest("POST", "/api/inquiries", data);
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Заявка отправлена!",
        description: "Мы свяжемся с вами в ближайшее время.",
      });
      setFormData({ name: "", phone: "", furnitureType: "", comment: "" });
    },
    onError: (error: any) => {
      toast({
        title: "Ошибка",
        description: error.message || "Не удалось отправить заявку. Попробуйте позже.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createInquiryMutation.mutate(formData);
  };

  return (
    <section id="contact" className="py-16 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-display font-bold text-3xl lg:text-5xl mb-4">Свяжитесь с Нами</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Оставьте заявку, и мы свяжемся с вами в течение 15 минут
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="p-6 lg:p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  Ваше имя
                </label>
                <Input
                  id="name"
                  placeholder="Введите ваше имя"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  data-testid="input-name"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium mb-2">
                  Телефон
                </label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+7 (___) ___-__-__"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  required
                  data-testid="input-phone"
                />
              </div>

              <div>
                <label htmlFor="furnitureType" className="block text-sm font-medium mb-2">
                  Тип мебели
                </label>
                <Select
                  value={formData.furnitureType}
                  onValueChange={(value) => setFormData({ ...formData, furnitureType: value })}
                >
                  <SelectTrigger id="furnitureType" data-testid="select-furniture-type">
                    <SelectValue placeholder="Выберите тип мебели" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="sofa">Диван</SelectItem>
                    <SelectItem value="armchair">Кресло</SelectItem>
                    <SelectItem value="mattress">Матрас</SelectItem>
                    <SelectItem value="carpet">Ковер</SelectItem>
                    <SelectItem value="car">Автомобильные сидения</SelectItem>
                    <SelectItem value="office">Офисная мебель</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="comment" className="block text-sm font-medium mb-2">
                  Комментарий
                </label>
                <Textarea
                  id="comment"
                  placeholder="Расскажите о вашей мебели и особенностях загрязнения"
                  rows={4}
                  value={formData.comment}
                  onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                  data-testid="textarea-comment"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full"
                disabled={createInquiryMutation.isPending}
                data-testid="button-submit-form"
              >
                {createInquiryMutation.isPending ? "Отправка..." : "Отправить заявку"}
              </Button>
            </form>
          </Card>

          <div className="space-y-6">
            <Card className="p-6 hover-elevate transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-2">Телефон</h3>
                  <a
                    href="tel:+79991234567"
                    className="text-2xl font-bold text-primary hover-elevate inline-block px-2 py-1 rounded-md"
                    data-testid="link-contact-phone"
                  >
                    +7 (999) 123-45-67
                  </a>
                  <p className="text-muted-foreground text-sm mt-2">Звоните с 8:00 до 22:00</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover-elevate transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-chart-2/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-chart-2" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-2">Адрес</h3>
                  <p className="text-foreground">г. Краснодар, ул. Красная, 123</p>
                  <p className="text-muted-foreground text-sm mt-2">Офис 45, 2 этаж</p>
                </div>
              </div>
            </Card>

            <Card className="p-6 hover-elevate transition-all">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-chart-3/10 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-6 h-6 text-chart-3" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg mb-2">Время работы</h3>
                  <p className="text-foreground">Пн-Вс: 8:00 — 22:00</p>
                  <p className="text-muted-foreground text-sm mt-2">Без выходных и праздников</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
