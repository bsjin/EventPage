import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users } from "lucide-react";

interface TeamCardProps {
  name: string;
  color: string;
  members: string[];
  onClick?: () => void;
}

export default function TeamCard({ name, color, members, onClick }: TeamCardProps) {
  return (
    <Card 
      className="hover-elevate active-elevate-2 cursor-pointer" 
      data-testid={`card-team-${name}`}
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle className="text-xl flex items-center gap-2">
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: color }}
          />
          팀 {name}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <Users className="h-4 w-4" />
          <span>{members.length}명</span>
        </div>
        <div className="space-y-1">
          {members.map((member, idx) => (
            <div
              key={idx}
              className="text-sm py-1 px-2 rounded-md bg-secondary/50"
              data-testid={`text-member-${member}`}
            >
              {member}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
