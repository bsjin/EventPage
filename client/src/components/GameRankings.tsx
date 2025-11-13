import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Trophy } from "lucide-react";
import type { Team, GameScore } from "@shared/schema";

interface GameRankingsProps {
  teams: Team[];
  scores: GameScore[];
}

export default function GameRankings({ teams, scores }: GameRankingsProps) {
  const calculateGameRankings = (gameNumber: 1 | 2 | 3) => {
    const gameKey = `game${gameNumber}` as keyof Pick<GameScore, 'game1' | 'game2' | 'game3'>;
    
    const teamsWithScores = teams.map(team => {
      const score = scores.find(s => s.teamId === team.id);
      return {
        team,
        score: score?.[gameKey] || 0
      };
    });
    
    teamsWithScores.sort((a, b) => b.score - a.score);
    
    return teamsWithScores.map((item, idx) => ({
      ...item,
      rank: idx + 1
    }));
  };

  const game1Rankings = calculateGameRankings(1);
  const game2Rankings = calculateGameRankings(2);
  const game3Rankings = calculateGameRankings(3);

  const renderRanking = (rankings: ReturnType<typeof calculateGameRankings>) => (
    <div className="space-y-2">
      {rankings.map(({ team, score, rank }) => (
        <div
          key={team.id}
          className="flex items-center justify-between p-2 rounded-lg hover-elevate"
        >
          <div className="flex items-center gap-3">
            {rank <= 2 ? (
              <Badge variant="default" className="bg-primary w-8 flex justify-center">
                {rank}
              </Badge>
            ) : (
              <span className="text-muted-foreground w-8 text-center">{rank}</span>
            )}
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: team.color }}
              />
              <span className="font-medium">팀 {team.name}</span>
            </div>
          </div>
          <span className="font-bold text-lg">{score}</span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Trophy className="h-5 w-5 text-chart-1" />
            게임 1 순위
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderRanking(game1Rankings)}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Trophy className="h-5 w-5 text-chart-2" />
            게임 2 순위
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderRanking(game2Rankings)}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl flex items-center gap-2">
            <Trophy className="h-5 w-5 text-chart-3" />
            게임 3 순위
          </CardTitle>
        </CardHeader>
        <CardContent>
          {renderRanking(game3Rankings)}
        </CardContent>
      </Card>
    </div>
  );
}
