import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { Activity } from "lucide-react";

export const Route = createFileRoute("/auth/callback")({
  component: AuthCallbackPage,
});

function AuthCallbackPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const handleCallback = async () => {
      const { data, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error("Auth callback error:", error.message);
        toast.error("Authentication failed: " + error.message);
        navigate({ to: "/auth" });
        return;
      }

      if (data?.session) {
        toast.success("Successfully authenticated!");
        
        // In a real app, we might check user role here
        // For now, redirect to dashboard (to be created) or home
        navigate({ to: "/dashboard" });
      } else {
        navigate({ to: "/auth" });
      }
    };

    handleCallback();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center p-6 text-white">
      <div className="flex flex-col items-center gap-4">
        <Activity className="w-12 h-12 text-blue-500 animate-pulse" />
        <h1 className="text-xl font-semibold">Completing authentication...</h1>
        <p className="text-slate-400">Please wait while we set up your session.</p>
      </div>
    </div>
  );
}
