import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit, Check, X } from "lucide-react";
import type { Team, GameScore } from "@shared/schema";

interface TeamDetailModalProps {
  team: Team | null;
  score: GameScore | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  isAdmin: boolean;
  onScoreUpdate?: (teamId: string, scores: { game1: number; game2: number; game3: number }) => void;
}

export default function TeamDetailModal({
  team,
  score,
  open,
  onOpenChange,
  isAdmin,
  onScoreUpdate,
}: TeamDetailModalProps) {
  const [editMode, setEditMode] = useState(false);
  const [editedMembers, setEditedMembers] = useState<string[]>([]);
  const [editedScores, setEditedScores] = useState({
    game1: 0,
    game2: 0,
    game3: 0,
  });

  useEffect(() => {
    if (team && score) {
      setEditedMembers([...team.members]);
      setEditedScores({
        game1: score.game1 || 0,
        game2: score.game2 || 0,
        game3: score.game3 || 0,
      });
    }
  }, [team, score]);

  if (!team) return null;

  const handleSave = () => {
    if (team && onScoreUpdate) {
      onScoreUpdate(team.id, editedScores);
    }
    console.log('Saving team data:', { members: editedMembers, scores: editedScores });
    setEditMode(false);
  };

  const handleCancel = () => {
    if (team && score) {
      setEditedMembers([...team.members]);
      setEditedScores({
        game1: score.game1 || 0,
        game2: score.game2 || 0,
        game3: score.game3 || 0,
      });
    }
    setEditMode(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: team.color }}
              />
              팀 {team.name} 상세 정보
            </DialogTitle>
            {isAdmin && !editMode && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => setEditMode(true)}
                data-testid="button-edit-team"
              >
                <Edit className="h-4 w-4" />
              </Button>
            )}
          </div>
        </DialogHeader>
        
        <div className="space-y-6">
          <div>
            <h3 className="font-semibold mb-3">팀원</h3>
            {editMode ? (
              <div className="space-y-2">
                {editedMembers.map((member, idx) => (
                  <Input
                    key={idx}
                    value={member}
                    onChange={(e) => {
                      const newMembers = [...editedMembers];
                      newMembers[idx] = e.target.value;
                      setEditedMembers(newMembers);
                    }}
                    data-testid={`input-member-${idx}`}
                  />
                ))}
              </div>
            ) : (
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
            )}
          </div>

          <div>
            <h3 className="font-semibold mb-3">게임별 점수</h3>
            <div className="space-y-3">
              {editMode ? (
                <>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">게임 1</span>
                    <Input
                      type="number"
                      value={editedScores.game1}
                      onChange={(e) =>
                        setEditedScores({ ...editedScores, game1: parseInt(e.target.value) || 0 })
                      }
                      className="w-24"
                      data-testid="input-game1-score"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">게임 2</span>
                    <Input
                      type="number"
                      value={editedScores.game2}
                      onChange={(e) =>
                        setEditedScores({ ...editedScores, game2: parseInt(e.target.value) || 0 })
                      }
                      className="w-24"
                      data-testid="input-game2-score"
                    />
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-medium">게임 3</span>
                    <Input
                      type="number"
                      value={editedScores.game3}
                      onChange={(e) =>
                        setEditedScores({ ...editedScores, game3: parseInt(e.target.value) || 0 })
                      }
                      className="w-24"
                      data-testid="input-game3-score"
                    />
                  </div>
                </>
              ) : (
                <>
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
                </>
              )}
            </div>
          </div>

          {editMode && (
            <div className="flex gap-2">
              <Button
                variant="outline"
                onClick={handleCancel}
                className="flex-1"
                data-testid="button-cancel-edit"
              >
                <X className="mr-2 h-4 w-4" />
                취소
              </Button>
              <Button
                onClick={handleSave}
                className="flex-1"
                data-testid="button-save-edit"
              >
                <Check className="mr-2 h-4 w-4" />
                저장
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
