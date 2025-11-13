import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { X, Upload } from "lucide-react";
import { Dialog, DialogContent } from "@/components/ui/dialog";

interface Photo {
  id: string;
  url: string;
  uploadedAt: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
  isAdmin?: boolean;
  onUpload?: () => void;
}

export default function PhotoGallery({
  photos,
  isAdmin = false,
  onUpload,
}: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  return (
    <div className="space-y-6">
      {isAdmin && (
        <div className="flex justify-end">
          <Button onClick={onUpload} data-testid="button-upload-photo">
            <Upload className="mr-2 h-4 w-4" />
            사진 업로드
          </Button>
        </div>
      )}

      {photos.length === 0 ? (
        <Card className="p-12 text-center">
          <p className="text-muted-foreground text-lg">
            아직 업로드된 사진이 없습니다
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {photos.map((photo) => (
            <Card
              key={photo.id}
              className="overflow-hidden cursor-pointer hover-elevate active-elevate-2"
              onClick={() => setSelectedPhoto(photo)}
              data-testid={`card-photo-${photo.id}`}
            >
              <img
                src={photo.url}
                alt="Event photo"
                className="w-full aspect-square object-cover"
              />
            </Card>
          ))}
        </div>
      )}

      <Dialog
        open={selectedPhoto !== null}
        onOpenChange={() => setSelectedPhoto(null)}
      >
        <DialogContent className="max-w-4xl p-0">
          {selectedPhoto && (
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-2 right-2 z-10 bg-black/50 hover:bg-black/70 text-white"
                onClick={() => setSelectedPhoto(null)}
                data-testid="button-close-photo"
              >
                <X className="h-4 w-4" />
              </Button>
              <img
                src={selectedPhoto.url}
                alt="Event photo"
                className="w-full h-auto"
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
