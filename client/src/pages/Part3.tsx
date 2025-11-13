import { useState } from "react";
import EventInfoCard from "@/components/EventInfoCard";
import EventInfoEditModal from "@/components/EventInfoEditModal";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { AlertCircle } from "lucide-react";

interface Part3Props {
  isAdmin?: boolean;
}

export default function Part3({ isAdmin = false }: Part3Props) {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [eventInfo, setEventInfo] = useState({
    title: "에프터 파티",
    time: "21:00",
    location: "미정",
    address: "추후 공지 예정",
    notices: [
      "자유로운 네트워킹 시간",
      "소규모 그룹 활동",
      "즐거운 대화와 휴식",
    ],
  });

  const handleSave = (newInfo: typeof eventInfo) => {
    setEventInfo(newInfo);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl md:text-5xl font-bold">3부 - 에프터 파티</h1>
          {isAdmin && (
            <Button
              variant="outline"
              onClick={() => setEditModalOpen(true)}
              data-testid="button-edit-info"
            >
              <Edit className="mr-2 h-4 w-4" />
              정보 수정
            </Button>
          )}
        </div>

        <Card className="bg-muted border-2">
          <CardContent className="flex items-start gap-3 p-6">
            <AlertCircle className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <p className="font-medium mb-1">장소 미정</p>
              <p className="text-sm text-muted-foreground">
                3부 행사 장소는 추후 공지 예정입니다
              </p>
            </div>
          </CardContent>
        </Card>

        <EventInfoCard
          part="3부"
          title={eventInfo.title}
          time={eventInfo.time}
          location={eventInfo.location}
          address={eventInfo.address}
          color="bg-chart-3"
        />

        <div className="prose max-w-none">
          <h3 className="text-2xl font-semibold mb-4">예상 프로그램</h3>
          <ul className="space-y-2 text-muted-foreground">
            {eventInfo.notices.map((notice, index) => (
              <li key={index}>{notice}</li>
            ))}
          </ul>
        </div>
      </div>

      <EventInfoEditModal
        open={editModalOpen}
        onOpenChange={setEditModalOpen}
        eventInfo={eventInfo}
        onSave={handleSave}
      />
    </div>
  );
}
