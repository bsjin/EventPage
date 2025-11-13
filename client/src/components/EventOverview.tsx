import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Gamepad2, Utensils, PartyPopper, ArrowRight } from "lucide-react";
import { Link } from "wouter";

export default function EventOverview() {
  const events = [
    {
      part: "1부",
      title: "레이저 아레나 게임",
      time: "17:00",
      location: "레이저 아레나 강남역점",
      icon: Gamepad2,
      color: "bg-primary",
      link: "/part1",
    },
    {
      part: "2부",
      title: "저녁 식사",
      time: "19:00",
      location: "제주흑다돈 강남직영점",
      icon: Utensils,
      color: "bg-accent",
      link: "/part2",
    },
    {
      part: "3부",
      title: "에프터 파티",
      time: "21:00",
      location: "미정",
      icon: PartyPopper,
      color: "bg-chart-3",
      link: "/part3",
    },
  ];

  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">행사 일정</h2>
          <p className="text-lg text-muted-foreground">
            3부로 구성된 특별한 하루
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((event) => {
            const Icon = event.icon;
            return (
              <Card key={event.part} className="hover-elevate" data-testid={`card-event-${event.part}`}>
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <Badge className={`${event.color} text-white`}>{event.part}</Badge>
                    <Icon className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <CardTitle className="text-2xl">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-sm">
                    <div className="text-muted-foreground">시간</div>
                    <div className="font-semibold">{event.time}</div>
                  </div>
                  <div className="text-sm">
                    <div className="text-muted-foreground">장소</div>
                    <div className="font-semibold">{event.location}</div>
                  </div>
                  <Link href={event.link}>
                    <a>
                      <Button className="w-full mt-4" variant="outline" data-testid={`button-view-${event.part}`}>
                        자세히 보기
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </a>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
