import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Lock } from "lucide-react";

interface NavigationProps {
  onAdminClick: () => void;
}

export default function Navigation({ onAdminClick }: NavigationProps) {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "홈" },
    { path: "/part1", label: "1부" },
    { path: "/part2", label: "2부" },
    { path: "/part3", label: "3부" },
    { path: "/photos", label: "사진" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/">
              <a className="text-base sm:text-lg md:text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" data-testid="link-home">
                BigData Cell Summit
              </a>
            </Link>
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <a>
                    <Button
                      variant={location === item.path ? "secondary" : "ghost"}
                      size="sm"
                      data-testid={`link-nav-${item.label}`}
                    >
                      {item.label}
                    </Button>
                  </a>
                </Link>
              ))}
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={onAdminClick}
            data-testid="button-admin"
          >
            <Lock className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
