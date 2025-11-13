import { useState } from "react";
import EventInfoCard from "@/components/EventInfoCard";
import EventInfoEditModal from "@/components/EventInfoEditModal";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import restaurantImage from "@assets/generated_images/Restaurant_dining_venue_13e289db.png";

interface Part2Props {
  isAdmin?: boolean;
}

export default function Part2({ isAdmin = false }: Part2Props) {
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [eventInfo, setEventInfo] = useState({
    title: "저녁 식사",
    time: "19:00",
    location: "제주흑다돈 강남직영점",
    address: "서울특별시 강남구 테헤란로 123",
    notices: [
      "레이저 아레나에서 도보 5분 거리에 위치해 있습니다",
      "편안한 분위기에서 맛있는 식사를 즐기실 수 있습니다",
      "특별 메뉴가 준비되어 있습니다",
    ],
  });

  const handleSave = (newInfo: typeof eventInfo) => {
    setEventInfo(newInfo);
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex items-center justify-between">
          <h1 className="text-4xl md:text-5xl font-bold">2부 - 저녁 식사</h1>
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

        <EventInfoCard
          part="2부"
          title={eventInfo.title}
          time={eventInfo.time}
          location={eventInfo.location}
          address={eventInfo.address}
          image={restaurantImage}
          color="bg-accent"
        />

        <div className="prose max-w-none">
          <h3 className="text-2xl font-semibold mb-4">안내사항</h3>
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
