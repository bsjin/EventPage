import { useState } from "react";
import TeamCard from "@/components/TeamCard";
import ScoreBoard from "@/components/ScoreBoard";
import EventInfoCard from "@/components/EventInfoCard";
import TeamDetailModal from "@/components/TeamDetailModal";
import GameRankings from "@/components/GameRankings";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import type { Team, GameScore } from "@shared/schema";
import laserArenaImage from "@assets/generated_images/Laser_arena_venue_image_8d956b57.png";

export default function Part1() {
  const [selectedTeam, setSelectedTeam] = useState<Team | null>(null);
  const [teamModalOpen, setTeamModalOpen] = useState(false);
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

  const [scores] = useState<GameScore[]>([
    { teamId: "1", game1: 45, game2: 52, game3: 48 },
    { teamId: "2", game1: 52, game2: 48, game3: 55 },
    { teamId: "3", game1: 38, game2: 41, game3: 39 },
    { teamId: "4", game1: 41, game2: 35, game3: 42 },
    { teamId: "5", game1: 35, game2: 38, game3: 35 },
    { teamId: "6", game1: 29, game2: 46, game3: 31 },
  ]);

  const teamsWithRank = teams.map((team) => {
    const score = scores.find((s) => s.teamId === team.id);
    const total = (score?.game1 || 0) + (score?.game2 || 0) + (score?.game3 || 0);
    return { team, total };
  });
  teamsWithRank.sort((a, b) => b.total - a.total);

  const handleTeamClick = (team: Team) => {
    setSelectedTeam(team);
    setTeamModalOpen(true);
  };

  const selectedScore = selectedTeam 
    ? scores.find(s => s.teamId === selectedTeam.id) || null
    : null;

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold mb-8">1부 - 레이저 아레나</h1>
          <EventInfoCard
            part="1부"
            title="레이저 아레나 게임"
            time="17:00"
            location="레이저 아레나 강남역점"
            address="서울특별시 강남구 강남대로 지하 396"
            image={laserArenaImage}
            color="bg-primary"
          />
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">팀 구성</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teamsWithRank.map(({ team }, idx) => (
              <TeamCard
                key={team.id}
                name={team.name}
                color={team.color}
                members={team.members}
                rank={idx + 1}
                onClick={() => handleTeamClick(team)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">종합 순위</h2>
            <Button variant="outline" data-testid="button-edit-scores">
              <Edit className="mr-2 h-4 w-4" />
              점수 수정
            </Button>
          </div>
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
      />
    </div>
  );
}
