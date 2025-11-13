import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import type { Team, GameScore } from "@shared/schema";

interface TeamDetailModalProps {
  team: Team | null;
  score: GameScore | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function TeamDetailModal({
  team,
  score,
  open,
  onOpenChange,
}: TeamDetailModalProps) {
  if (!team) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <div
              className="w-4 h-4 rounded-full"
              style={{ backgroundColor: team.color }}
            />
            팀 {team.name} 상세 정보
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-3">팀원</h3>
            <div className="grid grid-cols-2 gap-2">
              {team.members.map((member, idx) => (
                <div
                  key={idx}
                  className="text-sm py-1 px-2 rounded-md bg-secondary/50"
                >
                  {member}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">게임별 점수</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <span className="font-medium">게임 1</span>
                <Badge variant="outline" className="text-lg font-bold">
                  {score?.game1 !== null ? score?.game1 : '-'}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <span className="font-medium">게임 2</span>
                <Badge variant="outline" className="text-lg font-bold">
                  {score?.game2 !== null ? score?.game2 : '-'}
                </Badge>
              </div>
              <div className="flex items-center justify-between p-3 rounded-lg bg-secondary/30">
                <span className="font-medium">게임 3</span>
                <Badge variant="outline" className="text-lg font-bold">
                  {score?.game3 !== null ? score?.game3 : '-'}
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
