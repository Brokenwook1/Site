import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, User, Calendar, MessageSquare, Sofa } from "lucide-react";
import type { Inquiry } from "@shared/schema";
import { format } from "date-fns";
import { ru } from "date-fns/locale";

const statusLabels: Record<string, string> = {
  new: "Новая",
  contacted: "Связались",
  in_progress: "В работе",
  completed: "Выполнена",
  cancelled: "Отменена",
};

const statusColors: Record<string, "default" | "secondary" | "destructive"> = {
  new: "default",
  contacted: "secondary",
  in_progress: "secondary",
  completed: "default",
  cancelled: "destructive",
};

const furnitureTypeLabels: Record<string, string> = {
  sofa: "Диван",
  armchair: "Кресло",
  mattress: "Матрас",
  carpet: "Ковер",
  car: "Автомобильные сидения",
  office: "Офисная мебель",
};

export default function Admin() {
  const { data: inquiries, isLoading } = useQuery<Inquiry[]>({
    queryKey: ["/api/inquiries"],
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await fetch(`/api/inquiries/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (!response.ok) throw new Error("Failed to update status");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/inquiries"] });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Загрузка...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl lg:text-4xl mb-2">
            Панель Администратора
          </h1>
          <p className="text-muted-foreground">Управление заявками на химчистку</p>
        </div>

        {!inquiries || inquiries.length === 0 ? (
          <Card className="p-12 text-center">
            <p className="text-muted-foreground text-lg">Пока нет заявок</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {inquiries.map((inquiry) => (
              <Card key={inquiry.id} className="p-6" data-testid={`card-inquiry-${inquiry.id}`}>
                <div className="flex flex-col lg:flex-row gap-6">
                  <div className="flex-1 space-y-4">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="font-display font-semibold text-xl" data-testid={`text-name-${inquiry.id}`}>
                            {inquiry.name}
                          </h3>
                          <Badge variant={statusColors[inquiry.status] || "default"}>
                            {statusLabels[inquiry.status] || inquiry.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span>
                            {format(new Date(inquiry.createdAt), "d MMMM yyyy, HH:mm", {
                              locale: ru,
                            })}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="flex items-center gap-2">
                        <Phone className="w-4 h-4 text-primary" />
                        <a
                          href={`tel:${inquiry.phone}`}
                          className="font-medium hover-elevate px-2 py-1 rounded-md"
                          data-testid={`link-phone-${inquiry.id}`}
                        >
                          {inquiry.phone}
                        </a>
                      </div>

                      <div className="flex items-center gap-2">
                        <Sofa className="w-4 h-4 text-primary" />
                        <span className="font-medium">
                          {furnitureTypeLabels[inquiry.furnitureType] || inquiry.furnitureType}
                        </span>
                      </div>
                    </div>

                    {inquiry.comment && (
                      <div className="flex items-start gap-2 p-3 bg-muted/30 rounded-md">
                        <MessageSquare className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <p className="text-sm text-muted-foreground flex-1">
                          {inquiry.comment}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex lg:flex-col gap-2">
                    <Button
                      size="sm"
                      variant={inquiry.status === "contacted" ? "default" : "outline"}
                      onClick={() =>
                        updateStatusMutation.mutate({ id: inquiry.id, status: "contacted" })
                      }
                      disabled={updateStatusMutation.isPending}
                      data-testid={`button-status-contacted-${inquiry.id}`}
                    >
                      Связались
                    </Button>
                    <Button
                      size="sm"
                      variant={inquiry.status === "in_progress" ? "default" : "outline"}
                      onClick={() =>
                        updateStatusMutation.mutate({ id: inquiry.id, status: "in_progress" })
                      }
                      disabled={updateStatusMutation.isPending}
                      data-testid={`button-status-in-progress-${inquiry.id}`}
                    >
                      В работе
                    </Button>
                    <Button
                      size="sm"
                      variant={inquiry.status === "completed" ? "default" : "outline"}
                      onClick={() =>
                        updateStatusMutation.mutate({ id: inquiry.id, status: "completed" })
                      }
                      disabled={updateStatusMutation.isPending}
                      data-testid={`button-status-completed-${inquiry.id}`}
                    >
                      Выполнена
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
