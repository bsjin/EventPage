import { useState } from 'react';
import EventInfoEditModal from '../EventInfoEditModal';
import { Button } from '@/components/ui/button';

export default function EventInfoEditModalExample() {
  const [open, setOpen] = useState(false);

  const eventInfo = {
    title: '저녁 식사',
    time: '19:00',
    location: '제주흑다돈 강남직영점',
    address: '서울특별시 강남구 테헤란로 123',
    notices: [
      '레이저 아레나에서 도보 5분 거리에 위치해 있습니다',
      '편안한 분위기에서 맛있는 식사를 즐기실 수 있습니다',
      '특별 메뉴가 준비되어 있습니다',
    ],
  };

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>행사 정보 수정</Button>
      <EventInfoEditModal
        open={open}
        onOpenChange={setOpen}
        eventInfo={eventInfo}
        onSave={(info) => console.log('Saved:', info)}
      />
    </div>
  );
}
