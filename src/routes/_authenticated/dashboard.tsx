import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Activity, Database, Brain, Share2, Plus, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/_authenticated/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const { data: profile } = useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        // Return fallback profile if in mock auth mode
        if (typeof window !== 'undefined' && localStorage.getItem('gm_mock_auth') === 'true') {
          return { full_name: "Demo User", role: "user" };
        }
        return null;
      }
      // Access via any to bypass strict type checking against empty generated schema
      const { data } = await (supabase as any).from("profiles").select("*").eq("id", user.id).single();
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 p-6 pt-24">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold">Welcome back, {profile?.full_name || "User"}</h1>
            <p className="text-slate-400">Here's what's happening with your graph intelligence.</p>
          </div>
          <Button className="bg-blue-600 hover:bg-blue-500">
            <Plus className="w-4 h-4 mr-2" />
            New Analysis
          </Button>
        </header>

        <div className="grid md:grid-cols-4 gap-6">
          <StatCard icon={<Database className="text-blue-400" />} title="Datasets" value="12" />
          <StatCard icon={<Brain className="text-purple-400" />} title="Analyses" value="48" />
          <StatCard icon={<Share2 className="text-cyan-400" />} title="Communities" value="156" />
          <StatCard icon={<Activity className="text-green-400" />} title="Health" value="99.9%" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-slate-950/50 border border-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-400">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">Network analysis completed</p>
                        <p className="text-xs text-slate-500">Global Supply Chain Graph</p>
                      </div>
                    </div>
                    <span className="text-xs text-slate-500">2h ago</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-900/50 border-slate-800">
            <CardHeader>
              <CardTitle>AI Insights</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="p-4 rounded-lg bg-blue-500/5 border border-blue-500/10">
                <p className="text-sm text-blue-100 leading-relaxed italic">
                  "I've detected a significant cluster emerging in your latest dataset. Community 4 exhibits high centrality scores, suggesting a potential bottleneck in your logistics network."
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, title, value }: { icon: React.ReactNode; title: string; value: string }) {
  return (
    <Card className="bg-slate-900/50 border-slate-800">
      <CardContent className="pt-6">
        <div className="flex items-center gap-4">
          <div className="p-2 rounded-lg bg-slate-950 border border-slate-800">{icon}</div>
          <div>
            <p className="text-sm text-slate-400">{title}</p>
            <p className="text-2xl font-bold">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
