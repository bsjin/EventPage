import { useState } from "react";
import TeamCard from "@/components/TeamCard";
import ScoreBoard from "@/components/ScoreBoard";
import EventInfoCard from "@/components/EventInfoCard";
import EventInfoEditModal from "@/components/EventInfoEditModal";
import TeamDetailModal from "@/components/TeamDetailModal";
import GameRankings from "@/components/GameRankings";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import type { Team, GameScore } from "@shared/schema";
import laserArenaImage from "@assets/generated_images/Laser_arena_venue_image_8d956b57.png";

interface Part1Props {
  isAdmin?: boolean;
}

export default function Part1({ isAdmin = false }: Part1Props) {
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
  const [eventEditModalOpen, setEventEditModalOpen] = useState(false);

  const [eventInfo, setEventInfo] = useState({
    title: "레이저 아레나",
    time: "17:00",
    location: "강남 레이저 아레나",
    address: "서울특별시 강남구 테헤란로 456",
    notices: [
      "팀별로 3개의 게임을 진행합니다",
      "각 게임마다 점수가 부여되며, 종합 점수로 순위가 결정됩니다",
      "안전을 위해 운동화 착용을 권장합니다",
    ],
  });

  const handleEventInfoSave = (newInfo: typeof eventInfo) => {
    setEventInfo(newInfo);
  };
  const [teams] = useState<Team[]>([
    {
      id: "1",
      name: "A",
      color: "#A855F7",
      members: ["배수현_a1b", "배수현_c2d", "배수현_e3f", "배수현_g4h", "배수현_i5j", "배수현_k6l", "배수현_m7n", "배수현_o8p"],
    },
    {
      id: "2",
      name: "B",
      color: "#06B6D4",
      members: ["배수현_q9r", "배수현_s0t", "배수현_u1v", "배수현_w2x", "배수현_y3z", "배수현_a4b", "배수현_c5d", "배수현_e6f"],
    },
    {
      id: "3",
      name: "C",
      color: "#F59E0B",
      members: ["배수현_g7h", "배수현_i8j", "배수현_k9l", "배수현_m0n", "배수현_o1p", "배수현_q2r", "배수현_s3t", "배수현_u4v"],
    },
    {
      id: "4",
      name: "D",
      color: "#EF4444",
      members: ["배수현_w5x", "배수현_y6z", "배수현_a7b", "배수현_c8d", "배수현_e9f", "배수현_g0h", "배수현_i1j", "배수현_k2l"],
    },
    {
      id: "5",
      name: "E",
      color: "#10B981",
      members: ["배수현_m3n", "배수현_o4p", "배수현_q5r", "배수현_s6t", "배수현_u7v", "배수현_w8x", "배수현_y9z", "배수현_a0b"],
    },
    {
      id: "6",
      name: "F",
      color: "#8B5CF6",
      members: ["배수현_c1d", "배수현_e2f", "배수현_g3h", "배수현_i4j", "배수현_k5l", "배수현_m6n", "배수현_o7p", "배수현_q8r"],
    },
  ]);

  const [scores, setScores] = useState<GameScore[]>([
    { teamId: "1", game1: 45, game2: 52, game3: 48 },
    { teamId: "2", game1: 52, game2: 48, game3: 55 },
    { teamId: "3", game1: 38, game2: 41, game3: 39 },
    { teamId: "4", game1: 41, game2: 35, game3: 42 },
    { teamId: "5", game1: 35, game2: 38, game3: 35 },
    { teamId: "6", game1: 29, game2: 46, game3: 31 },
  ]);

  const handleTeamClick = (team: Team) => {
    setSelectedTeam(team);
    setTeamModalOpen(true);
  };

  const handleScoreUpdate = (teamId: string, newScores: { game1: number; game2: number; game3: number }) => {
    setScores(prevScores => 
      prevScores.map(score => 
        score.teamId === teamId 
          ? { teamId, game1: newScores.game1, game2: newScores.game2, game3: newScores.game3 }
          : score
      )
    );
  };

  const selectedScore = selectedTeam 
    ? scores.find(s => s.teamId === selectedTeam.id) || null
    : null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div>
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl md:text-5xl font-bold">1부 - 레이저 아레나</h1>
            {isAdmin && (
              <Button
                variant="outline"
                onClick={() => setEventEditModalOpen(true)}
                data-testid="button-edit-event-info"
              >
                <Edit className="mr-2 h-4 w-4" />
                행사 정보 수정
              </Button>
            )}
          </div>
          <EventInfoCard
            part="1부"
            title={eventInfo.title}
            time={eventInfo.time}
            location={eventInfo.location}
            address={eventInfo.address}
            image={laserArenaImage}
            color="bg-primary"
          />
          <div className="prose max-w-none mt-6">
            <h3 className="text-2xl font-semibold mb-4">안내사항</h3>
            <ul className="space-y-2 text-muted-foreground">
              {eventInfo.notices.map((notice, index) => (
                <li key={index}>{notice}</li>
              ))}
            </ul>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">팀 구성</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team) => (
              <TeamCard
                key={team.id}
                name={team.name}
                color={team.color}
                members={team.members}
                onClick={() => handleTeamClick(team)}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">종합 순위</h2>
          <ScoreBoard teams={teams} scores={scores} />
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-6">게임별 순위</h2>
          <GameRankings teams={teams} scores={scores} />
        </div>
      </div>

      <TeamDetailModal
        team={selectedTeam}
        score={selectedScore}
        open={teamModalOpen}
        onOpenChange={setTeamModalOpen}
        isAdmin={isAdmin}
        onScoreUpdate={handleScoreUpdate}
      />

      <EventInfoEditModal
        open={eventEditModalOpen}
        onOpenChange={setEventEditModalOpen}
        eventInfo={eventInfo}
        onSave={handleEventInfoSave}
      />
    </div>
  );
}
