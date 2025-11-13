import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy } from "lucide-react";
import type { Team, GameScore } from "@shared/schema";

interface ScoreBoardProps {
  teams: Team[];
  scores: GameScore[];
}

interface TeamWithScore extends Team {
  game1: number | null;
  game2: number | null;
  game3: number | null;
  total: number;
  rank: number;
}

export default function ScoreBoard({ teams, scores }: ScoreBoardProps) {
  const teamsWithScores: TeamWithScore[] = teams.map((team) => {
    const score = scores.find((s) => s.teamId === team.id) || {
      game1: null,
      game2: null,
      game3: null,
    };
    const total = (score.game1 || 0) + (score.game2 || 0) + (score.game3 || 0);
    return { ...team, ...score, total, rank: 0 };
  });

  teamsWithScores.sort((a, b) => b.total - a.total);
  teamsWithScores.forEach((team, idx) => {
    team.rank = idx + 1;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Trophy className="h-6 w-6 text-primary" />
          게임 점수판
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-2 font-semibold">순위</th>
                <th className="text-left py-3 px-2 font-semibold">팀명</th>
                <th className="text-center py-3 px-2 font-semibold">게임 1</th>
                <th className="text-center py-3 px-2 font-semibold">게임 2</th>
                <th className="text-center py-3 px-2 font-semibold">게임 3</th>
                <th className="text-center py-3 px-2 font-semibold">총점</th>
              </tr>
            </thead>
            <tbody>
              {teamsWithScores.map((team) => (
                <tr
                  key={team.id}
                  className="border-b hover-elevate"
                  data-testid={`row-score-${team.name}`}
                >
                  <td className="py-3 px-2">
                    {team.rank <= 3 ? (
                      <Badge variant="default" className="bg-primary">
                        {team.rank}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground">{team.rank}</span>
                    )}
                  </td>
                  <td className="py-3 px-2">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: team.color }}
                      />
                      <span className="font-medium">{team.name}</span>
                    </div>
                  </td>
                  <td className="text-center py-3 px-2">
                    {team.game1 !== null ? (
                      <span className="font-semibold">{team.game1}</span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="text-center py-3 px-2">
                    {team.game2 !== null ? (
                      <span className="font-semibold">{team.game2}</span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="text-center py-3 px-2">
                    {team.game3 !== null ? (
                      <span className="font-semibold">{team.game3}</span>
                    ) : (
                      <span className="text-muted-foreground">-</span>
                    )}
                  </td>
                  <td className="text-center py-3 px-2">
                    <span className="text-lg font-bold text-primary">
                      {team.total}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
