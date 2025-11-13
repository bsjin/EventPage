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
  game1Rank: number;
  game2Rank: number;
  game3Rank: number;
  totalPoints: number;
  rank: number;
}

export default function ScoreBoard({ teams, scores }: ScoreBoardProps) {
  const teamCount = teams.length;
  
  const calculateRanks = (gameNumber: 1 | 2 | 3) => {
    const gameKey = `game${gameNumber}` as keyof Pick<GameScore, 'game1' | 'game2' | 'game3'>;
    const sorted = [...teams].sort((a, b) => {
      const scoreA = scores.find(s => s.teamId === a.id)?.[gameKey] || 0;
      const scoreB = scores.find(s => s.teamId === b.id)?.[gameKey] || 0;
      return scoreB - scoreA;
    });
    
    const ranks = new Map<string, number>();
    sorted.forEach((team, idx) => {
      ranks.set(team.id, teamCount - idx);
    });
    return ranks;
  };

  const game1Ranks = calculateRanks(1);
  const game2Ranks = calculateRanks(2);
  const game3Ranks = calculateRanks(3);

  const teamsWithScores: TeamWithScore[] = teams.map((team) => {
    const score = scores.find((s) => s.teamId === team.id) || {
      game1: null,
      game2: null,
      game3: null,
    };
    
    const game1Rank = game1Ranks.get(team.id) || 0;
    const game2Rank = game2Ranks.get(team.id) || 0;
    const game3Rank = game3Ranks.get(team.id) || 0;
    const totalPoints = game1Rank + game2Rank + game3Rank;
    
    return { 
      ...team, 
      ...score, 
      game1Rank,
      game2Rank,
      game3Rank,
      totalPoints, 
      rank: 0 
    };
  });

  teamsWithScores.sort((a, b) => b.totalPoints - a.totalPoints);
  teamsWithScores.forEach((team, idx) => {
    team.rank = idx + 1;
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl flex items-center gap-2">
          <Trophy className="h-6 w-6 text-primary" />
          종합 순위
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full min-w-max">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2 sm:py-3 px-1 sm:px-2 font-semibold whitespace-nowrap text-sm sm:text-base">순위</th>
                <th className="text-left py-2 sm:py-3 px-1 sm:px-2 font-semibold whitespace-nowrap text-sm sm:text-base">팀명</th>
                <th className="text-center py-2 sm:py-3 px-1 sm:px-2 font-semibold whitespace-nowrap text-sm sm:text-base">게임 1</th>
                <th className="text-center py-2 sm:py-3 px-1 sm:px-2 font-semibold whitespace-nowrap text-sm sm:text-base">게임 2</th>
                <th className="text-center py-2 sm:py-3 px-1 sm:px-2 font-semibold whitespace-nowrap text-sm sm:text-base">게임 3</th>
                <th className="text-center py-2 sm:py-3 px-1 sm:px-2 font-semibold whitespace-nowrap text-sm sm:text-base">종합 점수</th>
              </tr>
            </thead>
            <tbody>
              {teamsWithScores.map((team) => (
                <tr
                  key={team.id}
                  className="border-b hover-elevate"
                  data-testid={`row-score-${team.name}`}
                >
                  <td className="py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
                    {team.rank <= 2 ? (
                      <Badge variant="default" className="bg-primary text-xs sm:text-sm">
                        {team.rank}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground text-sm sm:text-base">{team.rank}</span>
                    )}
                  </td>
                  <td className="py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
                    <div className="flex items-center gap-1 sm:gap-2">
                      <div
                        className="w-2 h-2 sm:w-3 sm:h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: team.color }}
                      />
                      <span className="font-medium text-sm sm:text-base">팀 {team.name}</span>
                    </div>
                  </td>
                  <td className="text-center py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
                    {team.game1 !== null ? (
                      <span className="font-semibold text-sm sm:text-base">{team.game1}</span>
                    ) : (
                      <span className="text-muted-foreground text-sm sm:text-base">-</span>
                    )}
                  </td>
                  <td className="text-center py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
                    {team.game2 !== null ? (
                      <span className="font-semibold text-sm sm:text-base">{team.game2}</span>
                    ) : (
                      <span className="text-muted-foreground text-sm sm:text-base">-</span>
                    )}
                  </td>
                  <td className="text-center py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
                    {team.game3 !== null ? (
                      <span className="font-semibold text-sm sm:text-base">{team.game3}</span>
                    ) : (
                      <span className="text-muted-foreground text-sm sm:text-base">-</span>
                    )}
                  </td>
                  <td className="text-center py-2 sm:py-3 px-1 sm:px-2 whitespace-nowrap">
                    <span className="text-base sm:text-lg font-bold text-primary">
                      {team.totalPoints}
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
