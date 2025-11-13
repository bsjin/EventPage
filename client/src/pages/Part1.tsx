import { useState } from "react";
import TeamCard from "@/components/TeamCard";
import ScoreBoard from "@/components/ScoreBoard";
import EventInfoCard from "@/components/EventInfoCard";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import type { Team, GameScore } from "@shared/schema";
import laserArenaImage from "@assets/generated_images/Laser_arena_venue_image_8d956b57.png";

export default function Part1() {
  const [teams] = useState<Team[]>([
    {
      id: "1",
      name: "팀 알파",
      color: "#A855F7",
      members: ["김철수", "이영희", "박민수"],
    },
    {
      id: "2",
      name: "팀 베타",
      color: "#06B6D4",
      members: ["정수진", "최영수", "한지민"],
    },
    {
      id: "3",
      name: "팀 감마",
      color: "#F59E0B",
      members: ["이준호", "박서연", "강민재"],
    },
    {
      id: "4",
      name: "팀 델타",
      color: "#EF4444",
      members: ["윤서현", "조민석", "임다혜"],
    },
    {
      id: "5",
      name: "팀 엡실론",
      color: "#10B981",
      members: ["신재윤", "오수빈", "하준영"],
    },
    {
      id: "6",
      name: "팀 제타",
      color: "#8B5CF6",
      members: ["송유진", "남기훈", "차예린"],
    },
  ]);

  const [scores] = useState<GameScore[]>([
    { teamId: "1", game1: 6, game2: 5, game3: 6 },
    { teamId: "2", game1: 5, game2: 6, game3: 5 },
    { teamId: "3", game1: 4, game2: 4, game3: 4 },
    { teamId: "4", game1: 3, game2: 3, game3: 3 },
    { teamId: "5", game1: 2, game2: 2, game3: 2 },
    { teamId: "6", game1: 1, game2: 1, game3: 1 },
  ]);

  const teamsWithRank = teams.map((team) => {
    const score = scores.find((s) => s.teamId === team.id);
    const total = (score?.game1 || 0) + (score?.game2 || 0) + (score?.game3 || 0);
    return { team, total };
  });
  teamsWithRank.sort((a, b) => b.total - a.total);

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
            {teamsWithRank.map(({ team, total }, idx) => (
              <TeamCard
                key={team.id}
                name={team.name}
                color={team.color}
                members={team.members}
                rank={idx + 1}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold">게임 점수</h2>
            <Button variant="outline" data-testid="button-edit-scores">
              <Edit className="mr-2 h-4 w-4" />
              점수 수정
            </Button>
          </div>
          <ScoreBoard teams={teams} scores={scores} />
        </div>
      </div>
    </div>
  );
}
