import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, MapPin, Navigation } from "lucide-react";

interface EventInfoCardProps {
  part: string;
  title: string;
  time: string;
  location: string;
  address: string;
  image?: string;
  color: string;
}

export default function EventInfoCard({
  part,
  title,
  time,
  location,
  address,
  image,
  color,
}: EventInfoCardProps) {
  return (
    <Card className="overflow-hidden">
      {image && (
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
            <Badge className={`${color} text-white`}>{part}</Badge>
          </div>
        </div>
      )}
      <CardHeader>
        {!image && <Badge className={`${color} text-white w-fit mb-2`}>{part}</Badge>}
        <CardTitle className="text-3xl">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-start gap-3">
          <Clock className="h-5 w-5 text-muted-foreground mt-0.5" />
          <div>
            <div className="text-sm text-muted-foreground">시간</div>
            <div className="font-semibold text-lg">{time}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
          <div>
            <div className="text-sm text-muted-foreground">장소</div>
            <div className="font-semibold text-lg">{location}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Navigation className="h-5 w-5 text-muted-foreground mt-0.5" />
          <div>
            <div className="text-sm text-muted-foreground">주소</div>
            <div className="font-medium">{address}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
