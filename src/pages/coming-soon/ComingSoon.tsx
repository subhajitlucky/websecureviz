import { Zap, Play, Trophy, Shield, ArrowRight, Construction, Timer, CheckCircle2 } from 'lucide-react';
import { ComingSoonBanner } from '../../components/ui/ComingSoonBanner';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const ComingSoon = () => {
  return (
    <div className="min-h-screen relative pb-20 overflow-hidden">
      {/* Immersive Background */}
      <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-slate-100/[0.02] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] -mr-48 -mt-48 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-[120px] -ml-48 -mb-48 pointer-events-none" />
      
      {/* Hero Header */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in space-y-6">
            <Badge variant="outline" className="px-4 py-1.5 bg-primary/5 text-primary border-primary/20 font-bold uppercase tracking-[0.2em] text-[10px] animate-bounce-slow">
              <Construction className="h-3.5 w-3.5 mr-2" />
              Under Construction
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1]">
              The Next <span className="text-gradient">Evolution</span> of Security Labs
            </h1>
            <p className="text-xl md:text-2xl text-text-muted leading-relaxed max-w-3xl mx-auto font-medium">
              We're building a fully-fledged interactive ecosystem where you don't just learn about vulnerabilities—you experience them.
            </p>
          </div>
        </div>
      </section>

      {/* Primary Banner */}
      <section className="py-12">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <ComingSoonBanner
              message="Interactive Environments"
              features={[
                'Live Vulnerable App Sandbox',
                'Real-Time Attack Visualizer',
                'Defensive Configuration Labs',
                'Gamified Achievement System',
              ]}
            />
          </div>
        </div>
      </section>

      {/* Feature Deep Dive */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-6xl mx-auto space-y-16">
            <div className="text-center space-y-4">
              <h2 className="text-4xl md:text-5xl font-black tracking-tight">The Lab Roadmap</h2>
              <p className="text-text-muted text-xl font-medium">Four core pillars of our upcoming interactive training.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {[
                {
                  title: "Attack Simulations",
                  desc: "Watch real-world exploits unfold in a controlled environment. Interact with the traffic and see how payloads bypass traditional filters.",
                  icon: <Play className="h-8 w-8" />,
                  color: "bg-red-500",
                  points: ["Payload Injection", "Traffic Inspection", "Bypass Techniques"]
                },
                {
                  title: "Safe Sandbox",
                  desc: "Deploy your own vulnerable instances in a completely isolated cloud environment. Practice without risk to any real systems.",
                  icon: <Shield className="h-8 w-8" />,
                  color: "bg-blue-500",
                  points: ["Isolated Containers", "Real Web Code", "Instant Reset"]
                },
                {
                  title: "Defensive Mastery",
                  desc: "Learn to build impossible-to-break systems. Configure complex CSPs, implement modern CORS, and audit server-side defenses.",
                  icon: <Zap className="h-8 w-8" />,
                  color: "bg-green-500",
                  points: ["Policy Hardening", "Header Auditing", "Framework Security"]
                },
                {
                  title: "Progression System",
                  desc: "Earn XP, unlock badges, and track your ranking on the global leaderboard. Turn your security skills into a shareable profile.",
                  icon: <Trophy className="h-8 w-8" />,
                  color: "bg-purple-500",
                  points: ["Skill Hierarchy", "Peer Benchmarking", "Certificates"]
                }
              ].map((item, i) => (
                <Card key={i} className="rounded-[3rem] border-border/50 bg-bg-elevated/30 backdrop-blur-md overflow-hidden group hover:border-primary/30 transition-all duration-500 shadow-xl">
                   <div className="flex flex-col h-full">
                      <div className="p-10 space-y-6 flex-grow">
                         <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-2xl", item.color)}>
                            {item.icon}
                         </div>
                         <div className="space-y-3">
                            <h3 className="text-3xl font-bold tracking-tight">{item.title}</h3>
                            <p className="text-text-muted font-medium leading-relaxed text-lg">{item.desc}</p>
                         </div>
                         <div className="flex flex-wrap gap-2 pt-2">
                            {item.points.map((p, j) => (
                               <Badge key={j} variant="secondary" className="px-3 py-1 font-bold text-[10px] tracking-widest uppercase">{p}</Badge>
                            ))}
                         </div>
                      </div>
                      <div className="px-10 py-6 bg-bg/50 border-t border-border/50 flex items-center justify-between">
                         <span className="text-xs font-black uppercase tracking-widest opacity-40 italic">In Development</span>
                         <div className="flex gap-1">
                            {[1,2,3].map(d => <div key={d} className={cn("w-1.5 h-1.5 rounded-full", d <= (i+1) ? "bg-primary" : "bg-border")} />)}
                         </div>
                      </div>
                   </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
         <div className="absolute inset-0 bg-grid-slate-100/[0.05] pointer-events-none" />
         <div className="container relative z-10">
            <div className="max-w-4xl mx-auto">
               <div className="text-center mb-20 space-y-4">
                  <h2 className="text-4xl md:text-6xl font-black tracking-tight">The Launch Countdown</h2>
                  <p className="text-xl opacity-80 font-medium leading-relaxed">Our transparent timeline for shipping the labs.</p>
               </div>

               <div className="space-y-12 relative">
                  <div className="absolute left-6 top-0 bottom-0 w-px bg-white/20" />
                  
                  {[
                    { phase: "Alpha", title: "Visual Foundation", status: "Shipped", desc: "Core theory and diagrams complete.", icon: <CheckCircle2 className="h-6 w-6" />, current: false },
                    { phase: "Beta", title: "Simulations", status: "Active Coding", desc: "Animated attack/defense sequences with user controls.", icon: <Timer className="h-6 w-6" />, current: true },
                    { phase: "v1.0", title: "Live Environments", status: "Architecting", desc: "Docker-based vulnerable containers and grading engine.", icon: <Zap className="h-6 w-6" />, current: false },
                    { phase: "v2.0", title: "The Academy", status: "Planned", desc: "Team accounts, institutional features, and deep tracking.", icon: <Trophy className="h-6 w-6" />, current: false }
                  ].map((step, i) => (
                    <div key={i} className="flex gap-12 group relative">
                       <div className={cn(
                         "w-12 h-12 rounded-full border-2 flex items-center justify-center flex-shrink-0 z-10 transition-all duration-500",
                         step.current ? "bg-white text-primary border-white scale-125 shadow-[0_0_30px_rgba(255,255,255,0.4)]" : "bg-primary border-white/30 text-white/50"
                       )}>
                          {step.icon}
                       </div>
                       <div className={cn("space-y-2 pb-12", step.current ? "opacity-100" : "opacity-60 group-hover:opacity-100 transition-opacity")}>
                          <div className="flex items-center gap-4">
                             <h4 className="text-2xl font-black">{step.phase}: {step.title}</h4>
                             <Badge className={cn("font-black tracking-widest text-[10px] px-3", step.current ? "bg-white text-primary" : "bg-white/10 text-white border-white/20")}>
                                {step.status}
                             </Badge>
                          </div>
                          <p className="text-lg font-medium opacity-80">{step.desc}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Collaborative Section */}
      <section className="py-24">
         <div className="container">
            <Card className="max-w-5xl mx-auto rounded-[4rem] border-border/50 bg-bg-elevated/30 backdrop-blur-xl p-12 md:p-20 shadow-2xl relative overflow-hidden text-center space-y-10">
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/5 to-secondary/5 pointer-events-none" />
               <div className="relative z-10 space-y-6">
                  <h2 className="text-4xl md:text-6xl font-black tracking-tight">Help Us Build It</h2>
                  <p className="text-xl text-text-muted font-medium max-w-2xl mx-auto">
                     WebSecureViz is an open-source initiative. We're looking for developers, security experts, and educators to help shape the future of security education.
                  </p>
                  <div className="flex flex-wrap justify-center gap-4 pt-4">
                     <Button variant="outline" size="lg" className="h-16 px-10 rounded-2xl border-2 font-black text-lg group">
                        Join Discord
                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                     </Button>
                     <Button size="lg" className="h-16 px-10 rounded-2xl font-black text-lg shadow-xl shadow-primary/20">
                        View GitHub
                     </Button>
                  </div>
               </div>
            </Card>
         </div>
      </section>

      {/* Pre-Lab CTA */}
      <section className="py-24">
         <div className="container text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight italic text-text-muted/50">Don't wait for tomorrow.</h2>
            <div className="flex flex-col md:flex-row items-center justify-center gap-6">
               <p className="text-2xl font-black">Start mastering the fundamentals today.</p>
               <Button asChild size="lg" className="h-14 px-10 rounded-full font-black text-lg">
                  <Link to="/roadmap">Take the First Step</Link>
               </Button>
            </div>
         </div>
      </section>
    </div>
  );
};

export default ComingSoon;