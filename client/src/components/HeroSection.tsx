import { Card } from "@/components/ui/card";
import { Calendar, MapPin, Clock } from "lucide-react";
import heroImage from "@assets/generated_images/Tech_event_hero_background_89846f13.png";

export default function HeroSection() {
  return (
    <div className="relative h-[70vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16 sm:pt-0">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
          2025 BigData Cell Summit
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 sm:mb-12 font-medium">
          함께 만드는 최고의 순간
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-6 max-w-4xl mx-auto">
          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-4 sm:p-6 text-white hover-elevate">
            <Calendar className="h-6 w-6 sm:h-8 sm:w-8 mb-2 sm:mb-3 mx-auto text-accent" />
            <div className="text-xs sm:text-sm uppercase tracking-wide text-white/70 mb-1">날짜</div>
            <div className="text-base sm:text-lg font-semibold">2025.11.20</div>
          </Card>
          
          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-4 sm:p-6 text-white hover-elevate">
            <Clock className="h-6 w-6 sm:h-8 sm:w-8 mb-2 sm:mb-3 mx-auto text-primary" />
            <div className="text-xs sm:text-sm uppercase tracking-wide text-white/70 mb-1">시작 시간</div>
            <div className="text-base sm:text-lg font-semibold">17:00</div>
          </Card>
          
          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-4 sm:p-6 text-white hover-elevate">
            <MapPin className="h-6 w-6 sm:h-8 sm:w-8 mb-2 sm:mb-3 mx-auto text-accent" />
            <div className="text-xs sm:text-sm uppercase tracking-wide text-white/70 mb-1">장소</div>
            <div className="text-base sm:text-lg font-semibold">강남역</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
