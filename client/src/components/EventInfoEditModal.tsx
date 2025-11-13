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
import { Check, X } from "lucide-react";

interface EventInfo {
  title: string;
  time: string;
  location: string;
  address: string;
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

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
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
