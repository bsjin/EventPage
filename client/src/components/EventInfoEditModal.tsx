import { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Check, X, Plus, Trash2 } from "lucide-react";

interface EventInfo {
  title: string;
  time: string;
  location: string;
  address: string;
  notices: string[];
}

interface EventInfoEditModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  eventInfo: EventInfo;
  onSave: (info: EventInfo) => void;
}

export default function EventInfoEditModal({
  open,
  onOpenChange,
  eventInfo,
  onSave,
}: EventInfoEditModalProps) {
  const [editedInfo, setEditedInfo] = useState<EventInfo>(eventInfo);

  useEffect(() => {
    setEditedInfo(eventInfo);
  }, [eventInfo]);

  const handleSave = () => {
    onSave(editedInfo);
    onOpenChange(false);
  };

  const handleCancel = () => {
    setEditedInfo(eventInfo);
    onOpenChange(false);
  };

  const addNotice = () => {
    setEditedInfo({
      ...editedInfo,
      notices: [...editedInfo.notices, ""],
    });
  };

  const updateNotice = (index: number, value: string) => {
    const newNotices = [...editedInfo.notices];
    newNotices[index] = value;
    setEditedInfo({ ...editedInfo, notices: newNotices });
  };

  const removeNotice = (index: number) => {
    const newNotices = editedInfo.notices.filter((_, i) => i !== index);
    setEditedInfo({ ...editedInfo, notices: newNotices });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>행사 정보 수정</DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">제목</Label>
            <Input
              id="title"
              value={editedInfo.title}
              onChange={(e) =>
                setEditedInfo({ ...editedInfo, title: e.target.value })
              }
              data-testid="input-event-title"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="time">시간</Label>
            <Input
              id="time"
              value={editedInfo.time}
              onChange={(e) =>
                setEditedInfo({ ...editedInfo, time: e.target.value })
              }
              data-testid="input-event-time"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="location">장소</Label>
            <Input
              id="location"
              value={editedInfo.location}
              onChange={(e) =>
                setEditedInfo({ ...editedInfo, location: e.target.value })
              }
              data-testid="input-event-location"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">주소</Label>
            <Input
              id="address"
              value={editedInfo.address}
              onChange={(e) =>
                setEditedInfo({ ...editedInfo, address: e.target.value })
              }
              data-testid="input-event-address"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>안내사항</Label>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={addNotice}
                data-testid="button-add-notice"
              >
                <Plus className="mr-2 h-4 w-4" />
                항목 추가
              </Button>
            </div>
            <div className="space-y-2">
              {editedInfo.notices.map((notice, index) => (
                <div key={index} className="flex gap-2">
                  <Textarea
                    value={notice}
                    onChange={(e) => updateNotice(index, e.target.value)}
                    placeholder="안내사항을 입력하세요"
                    className="flex-1"
                    rows={2}
                    data-testid={`input-notice-${index}`}
                  />
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => removeNotice(index)}
                    data-testid={`button-remove-notice-${index}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>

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
        </div>
      </DialogContent>
    </Dialog>
  );
}
