import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Activity, Brain, Share2, Shield, Zap, Sparkles, ArrowRight, Menu, X } from "lucide-react";

import { useState, useEffect, Suspense, lazy } from "react";

const ForceGraph2D = lazy(() => import('react-force-graph-2d').then(mod => ({ default: mod.default })));

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    title: "GraphMind AI | Autonomous Graph Intelligence",
    meta: [
      {
        name: "description",
        content: "Discover Hidden Graph Intelligence with Autonomous AI. Intelligent graph analytics, pattern discovery, and interactive visualizations.",
      },
      { property: "og:title", content: "GraphMind AI" },
      { property: "og:description", content: "Autonomous AI for Intelligent Graph Analytics & Pattern Discovery" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});


function Index() {
  const [typedText, setTypedText] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const fullText = "Autonomous Graph Intelligence for the Modern Enterprise";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(interval);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 overflow-x-hidden selection:bg-cyan-500/30 font-sans">
      {/* Background Gradient Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[120px] rounded-full" />
      </div>

      {/* Nav */}
      <nav className="relative z-[100] border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-md sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              GraphMind AI
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/auth" className="hidden sm:block">
              <Button variant="ghost" className="text-slate-400 hover:text-white">Log in</Button>
            </Link>
            <Link to="/auth">
              <Button className="bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/25 px-6 rounded-lg">
                Get Started
              </Button>
            </Link>
            <button 
              className="md:hidden p-2 text-slate-400 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-slate-950 border-b border-slate-800 md:hidden p-6 space-y-4 shadow-2xl"
            >
              <a href="#features" onClick={() => setIsMenuOpen(false)} className="block text-lg text-slate-300">Features</a>
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="block text-lg text-slate-300">About</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="block text-lg text-slate-300">Pricing</a>
              <hr className="border-slate-800" />
              <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="block text-lg text-blue-400">Log in</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-40 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm font-medium rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 backdrop-blur-sm">
              <Sparkles className="w-4 h-4" />
              <span>Next-Gen Autonomous Graph Discovery</span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-[1.05] tracking-tight text-white">
              Uncover the <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-500">Hidden Geometry</span> of your Data
            </h1>
            
            <p className="max-w-3xl mx-auto text-xl text-slate-400 mb-12 leading-relaxed">
              Upload complex datasets and let our autonomous AI agents map connections, 
              detect clusters, and reveal non-obvious patterns in seconds.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/auth">
                <Button size="lg" className="h-14 px-10 bg-blue-600 hover:bg-blue-500 text-white rounded-full group text-lg font-semibold shadow-[0_0_30px_-5px_rgba(37,99,235,0.5)]">
                  Start Analyzing Now
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="h-14 px-10 border-slate-700 hover:bg-slate-800/50 text-white rounded-full text-lg font-semibold backdrop-blur-sm bg-slate-900/50 shadow-lg shadow-blue-500/5">
                  View Interactive Demo
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Dynamic Graph Animation Background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] -z-10 opacity-30 pointer-events-none">
           <Suspense fallback={null}>
              <InteractiveGraphHero />
           </Suspense>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-slate-900 bg-slate-950/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <StatItem value="10M+" label="Nodes Processed" />
          <StatItem value="500ms" label="Avg Latency" />
          <StatItem value="99.9%" label="Accuracy Rate" />
          <StatItem value="24/7" label="AI Monitoring" />
        </div>
      </section>


      {/* New Section: Why GraphMind AI */}
      <section id="about" className="py-24 px-6 border-t border-slate-900 bg-[#020617]">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Autonomous Graph Intelligence?</h2>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Traditional graph analysis requires deep expertise and manual algorithm selection. 
              GraphMind AI automates this complexity, allowing you to focus on results rather than implementation.
            </p>
            <ul className="space-y-4 text-slate-300">
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-blue-500/20 p-1 rounded">
                  <Zap className="w-4 h-4 text-blue-400" />
                </div>
                <span>Automated algorithm discovery and execution.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-purple-500/20 p-1 rounded">
                  <Shield className="w-4 h-4 text-purple-400" />
                </div>
                <span>Enterprise-grade security and RLS data protection.</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="mt-1 bg-cyan-500/20 p-1 rounded">
                  <Brain className="w-4 h-4 text-cyan-400" />
                </div>
                <span>Self-learning agent that improves over time.</span>
              </li>
            </ul>
          </div>
          <div className="relative">
             <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full" />
             <div className="relative aspect-square rounded-2xl border border-slate-800 bg-slate-900/40 p-8 flex items-center justify-center">
                <Brain className="w-32 h-32 text-blue-500 opacity-50" />
             </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 border-t border-slate-900 bg-slate-950/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Powerful Autonomous Features</h2>
            <p className="text-slate-400">Everything you need for deep graph exploration in one place.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Brain className="w-6 h-6 text-blue-400" />}
              title="Autonomous Analysis"
              description="The AI agent independently decides which algorithms to run based on your data structure."
            />
            <FeatureCard 
              icon={<Shield className="w-6 h-6 text-purple-400" />}
              title="Anomaly Detection"
              description="Identify fraudulent patterns and outlier nodes with sophisticated risk scoring."
            />
            <FeatureCard 
              icon={<Zap className="w-6 h-6 text-cyan-400" />}
              title="Real-time Processing"
              description="Fast graph computation using optimized NetworkX and Neo4j integrations."
            />
            <FeatureCard 
              icon={<Share2 className="w-6 h-6 text-indigo-400" />}
              title="Community Detection"
              description="Discover hidden clusters using Louvain and Girvan-Newman algorithms automatically."
            />
            <FeatureCard 
              icon={<Activity className="w-6 h-6 text-emerald-400" />}
              title="Interactive Visualization"
              description="Beautiful, responsive 2D and 3D graph renders with physics-based layouts."
            />
            <FeatureCard 
              icon={<Brain className="w-6 h-6 text-orange-400" />}
              title="Explainable AI"
              description="Every insight comes with a natural language explanation of the 'why' and 'how'."
            />
          </div>
        </div>
      </section>

      {/* New Section: Testimonials */}
      <section className="py-24 px-6 bg-slate-900/20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Trusted by Industry Experts</h2>
            <p className="text-slate-400">See how top companies use GraphMind AI to drive insights.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 rounded-2xl bg-slate-800/30 border border-slate-800">
                <p className="text-slate-300 italic mb-4">"GraphMind AI has revolutionized our fraud detection process. The autonomous insights are unmatched."</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20" />
                  <div>
                    <div className="text-sm font-semibold">Expert {i}</div>
                    <div className="text-xs text-slate-500">Data Scientist at TechCorp</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-slate-900 bg-[#020617]">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-slate-500 text-sm">
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-500" />
            <span className="font-bold text-slate-300">GraphMind AI</span>
          </div>
          <p>© 2026 GraphMind AI. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function StatItem({ value, label }: { value: string, label: string }) {
  return (
    <div className="space-y-2">
      <div className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">{value}</div>
      <div className="text-sm text-slate-500 font-medium uppercase tracking-wider">{label}</div>
    </div>
  );
}

function InteractiveGraphHero() {
  const [data, setData] = useState<{ nodes: any[], links: any[] }>({ nodes: [], links: [] });

  useEffect(() => {
    // Generate data only on client to avoid hydration mismatch
    const nodes = Array.from({ length: 40 }, (_, i) => ({ id: i }));
    const links = Array.from({ length: 60 }, () => ({
      source: Math.floor(Math.random() * 40),
      target: Math.floor(Math.random() * 40),
    }));
    setData({ nodes, links });
  }, []);

  if (typeof window === 'undefined' || data.nodes.length === 0) {
    return (
      <div className="w-full h-full flex items-center justify-center">
        <Activity className="w-12 h-12 text-blue-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <Suspense fallback={null}>
        {data.nodes.length > 0 && (
          <Suspense fallback={null}>
            <ForceGraph2D
              graphData={data}
              nodeLabel="id"
              nodeColor={() => '#3b82f6'}
              linkColor={() => 'rgba(59, 130, 246, 0.2)'}
              backgroundColor="rgba(0,0,0,0)"
              enableZoomInteraction={false}
              enablePanInteraction={false}
              cooldownTicks={100}
              nodeRelSize={6}
              linkWidth={2}
            />
          </Suspense>
        )}
      </Suspense>
    </div>
  );
}


function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="p-8 rounded-2xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/60 hover:border-slate-700 transition-all group"
    >
      <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-white">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  );
}

