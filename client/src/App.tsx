import { useState } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useToast } from "@/hooks/use-toast";
import Navigation from "@/components/Navigation";
import AdminModal from "@/components/AdminModal";
import Home from "@/pages/Home";
import Part1 from "@/pages/Part1";
import Part2 from "@/pages/Part2";
import Part3 from "@/pages/Part3";
import Photos from "@/pages/Photos";
import NotFound from "@/pages/not-found";

function Router({ isAdmin }: { isAdmin: boolean }) {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/part1">
        {() => <Part1 isAdmin={isAdmin} />}
      </Route>
      <Route path="/part2">
        {() => <Part2 isAdmin={isAdmin} />}
      </Route>
      <Route path="/part3">
        {() => <Part3 isAdmin={isAdmin} />}
      </Route>
      <Route path="/photos" component={Photos} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  const [adminModalOpen, setAdminModalOpen] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const { toast } = useToast();

  const handleAdminAuth = (password: string) => {
    if (password === "20251120") {
      setIsAdmin(true);
      setAdminModalOpen(false);
      toast({
        title: "인증 성공",
        description: "관리자 권한이 부여되었습니다",
      });
    } else {
      toast({
        title: "인증 실패",
        description: "패스워드가 올바르지 않습니다",
        variant: "destructive",
      });
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="min-h-screen bg-background">
          <Navigation onAdminClick={() => setAdminModalOpen(true)} />
          <Router isAdmin={isAdmin} />
          <AdminModal
            open={adminModalOpen}
            onOpenChange={setAdminModalOpen}
            onAuthenticate={handleAdminAuth}
          />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
