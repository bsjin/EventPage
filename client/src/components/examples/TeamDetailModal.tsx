import { useState } from 'react';
import TeamDetailModal from '../TeamDetailModal';
import { Button } from '@/components/ui/button';

export default function TeamDetailModalExample() {
  const [open, setOpen] = useState(false);

  const team = {
    id: '1',
    name: 'A',
    color: '#A855F7',
    members: ['배수현_a1b', '배수현_c2d', '배수현_e3f', '배수현_g4h', '배수현_i5j', '배수현_k6l', '배수현_m7n', '배수현_o8p'],
  };

  const score = {
    teamId: '1',
    game1: 45,
    game2: 52,
    game3: 48,
  };

  return (
    <div className="p-8">
      <Button onClick={() => setOpen(true)}>팀 상세보기</Button>
      <TeamDetailModal
        team={team}
        score={score}
        open={open}
        onOpenChange={setOpen}
        isAdmin={true}
        onScoreUpdate={(teamId, scores) => console.log('Score updated:', teamId, scores)}
      />
    </div>
  );
}
