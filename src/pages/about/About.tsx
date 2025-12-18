import { Shield, Heart, AlertTriangle, Info, Github } from 'lucide-react';
import { InfoBox } from '../../components/ui/InfoBox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen relative pb-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-slate-100/[0.02] pointer-events-none" />
      
      {/* Hero Header */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in space-y-6">
            <Badge variant="outline" className="px-4 py-1 bg-primary/5 text-primary border-primary/20 font-bold uppercase tracking-[0.2em] text-[10px]">
              <Info className="h-3.5 w-3.5 mr-2" />
              Project Mission
            </Badge>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-[1.1]">
              Democratizing <span className="text-gradient">Security</span> Intelligence
            </h1>
            <p className="text-xl md:text-2xl text-text-muted leading-relaxed max-w-3xl mx-auto font-medium">
              WebSecureViz is a specialized visual learning engine built to bridge the gap between abstract security theory and practical defensive intuition.
            </p>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-24 relative">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
               <div className="space-y-4">
                  <h2 className="text-4xl font-extrabold tracking-tight">Our Philosophy</h2>
                  <p className="text-lg text-text-muted font-medium leading-relaxed">
                    We believe that the best way to secure the web is to empower developers with clear, visual mental models of how vulnerabilities actually work.
                  </p>
               </div>
               
               <div className="space-y-4">
                  {[
                    { t: "Visual Over Text", d: "Diagrams and flows are better than walls of documentation for building intuition.", icon: <Eye className="h-5 w-5" /> },
                    { t: "Defense First", d: "We teach you to think like an attacker only so you can build better fortresses.", icon: <Shield className="h-5 w-5" /> },
                    { t: "Open Source", d: "Security knowledge should be free, peer-reviewed, and accessible to everyone.", icon: <Github className="h-5 w-5" /> }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-6 rounded-3xl bg-bg-elevated/50 border border-border/50 hover:border-primary/30 transition-all group">
                       <div className="mt-1 h-10 w-10 rounded-2xl bg-primary/10 text-primary flex-shrink-0 flex items-center justify-center transition-transform group-hover:scale-110">
                          {item.icon}
                       </div>
                       <div className="space-y-1">
                          <div className="font-bold text-lg">{item.t}</div>
                          <p className="text-text-muted text-sm font-medium">{item.d}</p>
                       </div>
                    </div>
                  ))}
               </div>
            </div>
            
            <div className="relative">
               <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl opacity-30 rounded-full" />
               <Card className="relative rounded-[3rem] border-border/50 bg-bg-elevated/30 backdrop-blur-md p-8 md:p-12 shadow-2xl">
                  <div className="space-y-8">
                     <div className="space-y-2">
                        <Badge variant="secondary" className="font-black text-[10px] tracking-widest uppercase">The Goal</Badge>
                        <h3 className="text-3xl font-black">Building Intuition</h3>
                     </div>
                     <p className="text-lg text-text-muted font-medium leading-relaxed">
                        Security isn't about memorizing checklists. It's about understanding the <strong>boundaries</strong> of origins, requests, and browsers. When you understand the boundary, you can see the hole.
                     </p>
                     <div className="pt-4 grid grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10">
                           <div className="text-2xl font-black text-primary">100%</div>
                           <div className="text-xs font-bold uppercase tracking-wider text-text-muted">Visual Content</div>
                        </div>
                        <div className="p-4 rounded-2xl bg-secondary/5 border border-secondary/10">
                           <div className="text-2xl font-black text-secondary">Open</div>
                           <div className="text-xs font-bold uppercase tracking-wider text-text-muted">For Contribution</div>
                        </div>
                     </div>
                  </div>
               </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Ethical Boundaries */}
      <section className="py-24 bg-bg-elevated/20">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-16">
            <div className="text-center space-y-4">
               <h2 className="text-4xl font-extrabold tracking-tight">The Ethical Sandbox</h2>
               <p className="text-xl text-text-muted font-medium max-w-2xl mx-auto">Maintaining strict boundaries for a safe learning environment.</p>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
               <Card className="rounded-[2.5rem] border-green-500/20 bg-green-500/5 overflow-hidden">
                  <CardHeader className="bg-green-500/10 p-8 border-b border-green-500/10">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white"><CheckCircle2 className="h-4 w-4" /></div>
                        <CardTitle className="text-xl font-bold text-green-700 dark:text-green-400 uppercase tracking-widest">What This IS</CardTitle>
                     </div>
                  </CardHeader>
                  <CardContent className="p-8 space-y-4">
                     {[
                       "Educational resource for modern developers",
                       "Deep dive into browser security internals",
                       "Visual reference for defensive architecture",
                       "Safe space for conceptual experimentation"
                     ].map((item, i) => (
                       <div key={i} className="flex items-start gap-3 font-medium text-green-800 dark:text-green-300">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-500 flex-shrink-0" />
                          <span>{item}</span>
                       </div>
                     ))}
                  </CardContent>
               </Card>

               <Card className="rounded-[2.5rem] border-red-500/20 bg-red-500/5 overflow-hidden">
                  <CardHeader className="bg-red-500/10 p-8 border-b border-red-500/10">
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center text-white"><X className="h-4 w-4" /></div>
                        <CardTitle className="text-xl font-bold text-red-700 dark:text-red-400 uppercase tracking-widest">What This IS NOT</CardTitle>
                     </div>
                  </CardHeader>
                  <CardContent className="p-8 space-y-4">
                     {[
                       "A platform for launching real-world attacks",
                       "A guide for illegal unauthorized access",
                       "A tool for creating malicious software",
                       "A replacement for professional security audits"
                     ].map((item, i) => (
                       <div key={i} className="flex items-start gap-3 font-medium text-red-800 dark:text-red-300">
                          <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-red-500 flex-shrink-0" />
                          <span>{item}</span>
                       </div>
                     ))}
                  </CardContent>
               </Card>
            </div>
            
            <InfoBox type="danger" className="bg-red-500/10 border-red-500/20 p-10 rounded-[3rem]">
               <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="p-4 bg-red-500 text-white rounded-3xl shadow-xl shadow-red-500/20"><AlertTriangle className="h-10 w-10" /></div>
                  <div className="space-y-4 text-center md:text-left">
                     <h4 className="text-2xl font-black text-red-600 uppercase tracking-tight">Legal Responsibility</h4>
                     <p className="text-lg font-medium text-red-800 dark:text-red-300 leading-relaxed">
                        Never test systems you do not own or have explicit written permission to test. Unauthorized access is a serious legal offense in most countries. Use the knowledge gained here exclusively for building safer applications.
                     </p>
                  </div>
               </div>
            </InfoBox>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24">
         <div className="container">
            <div className="text-center space-y-12 max-w-4xl mx-auto">
               <h2 className="text-4xl font-extrabold tracking-tight">Modern Stack for Modern Learning</h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {[
                    { l: "Frontend", v: "React 19" },
                    { l: "Styling", v: "Tailwind v4" },
                    { l: "Runtime", v: "Vite" },
                    { l: "Type Safety", v: "TypeScript" }
                  ].map((item, i) => (
                    <div key={i} className="space-y-2">
                       <div className="text-[10px] font-black uppercase tracking-widest text-text-muted">{item.l}</div>
                       <div className="text-2xl font-black">{item.v}</div>
                    </div>
                  ))}
               </div>
            </div>
         </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 relative">
         <div className="container relative z-10 text-center space-y-12">
            <div className="flex justify-center gap-2 mb-8">
               <Heart className="h-12 w-12 text-red-500 animate-pulse fill-red-500" />
            </div>
            <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-tight max-w-4xl mx-auto">
               Built for the <span className="text-gradient">Next Generation</span> of Security Minded Developers
            </h2>
            <p className="text-xl text-text-muted font-medium max-w-2xl mx-auto leading-relaxed">
               Thank you for being part of this initiative. Together, we can build a safer, more resilient web.
            </p>
            <div className="flex flex-wrap justify-center gap-4 pt-8">
               <Button asChild size="lg" className="h-16 px-10 rounded-2xl font-black text-xl shadow-2xl shadow-primary/20">
                  <Link to="/">Explore Visuals</Link>
               </Button>
               <Button asChild variant="outline" size="lg" className="h-16 px-10 rounded-2xl border-2 font-black text-xl">
                  <Link to="/roadmap">View Curriculum</Link>
               </Button>
            </div>
         </div>
      </section>
    </div>
  );
};

// Internal components
const CheckCircle2 = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>
);

const X = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);

const Eye = ({ className }: { className?: string }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0z"/><circle cx="12" cy="12" r="3"/></svg>
);

export default About;