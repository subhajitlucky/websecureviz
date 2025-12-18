import { Brain, CheckCircle2, Eye, HelpCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { cn } from '@/lib/utils';
import { Link } from 'react-router-dom';

const Exercises = () => {
  return (
    <div className="min-h-screen relative pb-20">
      <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-slate-100/[0.02] pointer-events-none" />
      
      {/* Hero Header */}
      <section className="relative pt-20 pb-16 border-b border-border/50 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-secondary/5 to-transparent pointer-events-none" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <Badge variant="outline" className="px-4 py-1.5 bg-secondary/5 text-secondary border-secondary/20 mb-6 font-bold uppercase tracking-widest text-[10px]">
              <Brain className="h-3 w-3 mr-2" />
              Cognitive Labs
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Test Your <span className="text-gradient">Security Intuition</span>
            </h1>
            <p className="text-xl text-text-muted leading-relaxed max-w-2xl mx-auto font-medium">
              Challenge yourself with conceptual scenarios and visual analysis designed to sharpen your defensive mindset.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16">
        <div className="container">
          <Tabs defaultValue="visual" className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8">
               <div className="space-y-1">
                  <h2 className="text-3xl font-bold tracking-tight">Active Training</h2>
                  <p className="text-text-muted font-medium">Select a training module to begin.</p>
               </div>
               <TabsList className="bg-bg-elevated/50 backdrop-blur-md border border-border/50 h-14 p-1 rounded-2xl">
                  <TabsTrigger value="visual" className="rounded-xl px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Visual Analysis</TabsTrigger>
                  <TabsTrigger value="scenarios" className="rounded-xl px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Real-World Scenarios</TabsTrigger>
                  <TabsTrigger value="assessment" className="rounded-xl px-6 font-bold data-[state=active]:bg-primary data-[state=active]:text-primary-foreground transition-all">Self-Assessment</TabsTrigger>
               </TabsList>
            </div>

            {/* Visual Analysis Tab */}
            <TabsContent value="visual" className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
               {[
                 {
                   id: 1,
                   title: "Identify the Vulnerability",
                   type: "XSS Analysis",
                   desc: "Examine this raw request and response pair. Can you spot the danger?",
                   content: (
                     <div className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                           <div className="space-y-3">
                              <div className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                 <div className="w-1 h-1 rounded-full bg-primary" /> HTTP Request
                              </div>
                              <div className="bg-black/5 dark:bg-white/5 p-6 rounded-3xl font-mono text-sm border border-border/50">
                                 <span className="text-secondary font-bold">GET</span> /search?q=<span className="text-red-500 font-bold">&lt;script&gt;alert('XSS')&lt;/script&gt;</span> HTTP/1.1<br />
                                 <span className="text-text-muted">Host: example.com</span>
                              </div>
                           </div>
                           <div className="space-y-3">
                              <div className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                 <div className="w-1 h-1 rounded-full bg-primary" /> Server Response
                              </div>
                              <div className="bg-black/5 dark:bg-white/5 p-6 rounded-3xl font-mono text-sm border border-border/50">
                                 &lt;h1&gt;Search results for: <span className="text-red-500 font-bold">&lt;script&gt;alert('XSS')&lt;/script&gt;</span>&lt;/h1&gt;
                              </div>
                           </div>
                        </div>
                        <div className="p-6 bg-secondary/5 rounded-3xl border border-secondary/20">
                           <div className="flex items-start gap-4">
                              <HelpCircle className="h-6 w-6 text-secondary mt-1" />
                              <div className="space-y-2">
                                 <h4 className="font-bold text-lg">Question: What type of XSS is this?</h4>
                                 <p className="text-text-muted font-medium">Think about how the data travels from the request to the response.</p>
                              </div>
                           </div>
                        </div>
                     </div>
                   ),
                   answer: {
                     title: "Reflected XSS",
                     desc: "The server immediately reflects user input into the HTML response without any sanitization or encoding. The script executes as soon as the victim loads the page.",
                     defense: "Always HTML-entity encode untrusted data before rendering it in the DOM."
                   }
                 },
                 {
                   id: 2,
                   title: "Predict Browser Behavior",
                   type: "CORS & SOP Check",
                   desc: "Will the browser allow or block these cross-origin attempts?",
                   content: (
                     <div className="grid md:grid-cols-3 gap-6">
                        {[
                          { s: "A", t: "app.example.com", r: "api.example.com/data", h: "None", rz: "Allowed (Same Subdomain)", color: "border-blue-500/30" },
                          { s: "B", t: "app.example.com", r: "api.other.com/data", h: "None", rz: "Blocked (CORS Required)", color: "border-red-500/30" },
                          { s: "C", t: "app.example.com", r: "api.other.com/data", h: "With Credentials", rz: "Blocked (Wildcard Restriction)", color: "border-amber-500/30" }
                        ].map((item, i) => (
                          <div key={i} className={cn("p-6 rounded-[2rem] bg-bg-elevated/50 border-2 space-y-4", item.color)}>
                             <div className="text-xs font-black uppercase tracking-widest opacity-60">Scenario {item.s}</div>
                             <div className="space-y-1">
                                <div className="text-[10px] font-bold text-text-muted">Origin</div>
                                <div className="text-sm font-bold truncate">{item.t}</div>
                             </div>
                             <div className="space-y-1">
                                <div className="text-[10px] font-bold text-text-muted">Target</div>
                                <div className="text-sm font-bold truncate">{item.r}</div>
                             </div>
                             <div className="pt-2">
                                <Badge className="w-full justify-center py-1.5 font-bold uppercase tracking-widest text-[10px]">{item.rz}</Badge>
                             </div>
                          </div>
                        ))}
                     </div>
                   ),
                   answer: {
                     title: "Browser Security Logic",
                     desc: "Scenario A is allowed as it's often considered same-site in some contexts, but strictly cross-origin if ports/protocols differ. Scenario B is definitely blocked without CORS headers. Scenario C is blocked because the browser refuses to send credentials if the server uses a wildcard (*) origin header.",
                     defense: "Always use explicit allow-lists for CORS instead of wildcards when dealing with authentication."
                   }
                 }
               ].map((item) => (
                 <Card key={item.id} className="overflow-hidden border-border/50 bg-bg-elevated/30 backdrop-blur-xl shadow-2xl rounded-[2.5rem] group">
                    <CardHeader className="p-10 pb-4">
                       <div className="flex items-center gap-4 mb-4">
                          <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">{item.id}</div>
                          <div className="space-y-1">
                             <CardTitle className="text-2xl font-extrabold">{item.title}</CardTitle>
                             <CardDescription className="font-bold text-primary uppercase tracking-widest text-[10px]">{item.type}</CardDescription>
                          </div>
                       </div>
                       <p className="text-text-muted font-medium text-lg leading-relaxed">{item.desc}</p>
                    </CardHeader>
                    <CardContent className="px-10 py-6">
                       {item.content}
                    </CardContent>
                    <CardFooter className="px-10 py-8 bg-bg/50 border-t border-border/50">
                       <details className="w-full group/answer">
                          <summary className="list-none cursor-pointer">
                             <div className="flex items-center justify-between w-full group/btn">
                                <div className="flex items-center gap-2 text-primary font-bold uppercase tracking-widest text-xs">
                                   <Eye className="h-4 w-4" /> Reveal Detailed Analysis
                                </div>
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-white transition-all">
                                   <ChevronDown className="h-5 w-5 group-open/answer:rotate-180 transition-transform" />
                                </div>
                             </div>
                          </summary>
                          <div className="mt-8 pt-8 border-t border-border/30 space-y-6 animate-in slide-in-from-top-4 duration-500">
                             <div className="grid md:grid-cols-[1fr_2fr] gap-8">
                                <div className="space-y-2">
                                   <div className="text-[10px] font-black uppercase tracking-widest text-green-600">Correct Identification</div>
                                   <div className="text-2xl font-black">{item.answer.title}</div>
                                </div>
                                <div className="space-y-4">
                                   <p className="text-text-muted font-medium leading-relaxed">{item.answer.desc}</p>
                                   <div className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20 flex items-start gap-3">
                                      <ShieldCheck className="h-5 w-5 text-green-600 mt-1" />
                                      <p className="text-sm font-bold text-green-700 dark:text-green-400">{item.answer.defense}</p>
                                   </div>
                                </div>
                             </div>
                          </div>
                       </details>
                    </CardFooter>
                 </Card>
               ))}
            </TabsContent>

            {/* Scenarios Tab */}
            <TabsContent value="scenarios" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {[
                    {
                      title: "E-Commerce Drift",
                      desc: "A search feature displays 'Results for: [term]' without encoding. An attacker sends a link with a script tag.",
                      vuln: "Reflected XSS",
                      impact: "Session Hijacking",
                      diff: "Beginner"
                    },
                    {
                      title: "The Silent API",
                      desc: "A mobile API accepts POST requests but has no CSRF protection because developers assume 'CORS is enough'.",
                      vuln: "CSRF",
                      impact: "Unauthorized Actions",
                      diff: "Intermediate"
                    },
                    {
                      title: "Trusted Partners",
                      desc: "A site loads scripts from 'trusted-partner.com', but that partner was recently compromised.",
                      vuln: "Third-Party Risk",
                      impact: "Malware Injection",
                      diff: "Advanced"
                    }
                  ].map((scenario, i) => (
                    <Card key={i} className="rounded-[2.5rem] border-border/50 bg-bg-elevated/50 flex flex-col group hover:border-primary/50 transition-all duration-500 overflow-hidden">
                       <div className="h-2 w-full bg-gradient-to-r from-primary/20 to-secondary/20 group-hover:from-primary group-hover:to-secondary transition-all" />
                       <CardHeader>
                          <Badge variant="outline" className="w-fit mb-4">{scenario.diff}</Badge>
                          <CardTitle className="text-2xl font-bold tracking-tight">{scenario.title}</CardTitle>
                       </CardHeader>
                       <CardContent className="flex-grow space-y-4">
                          <p className="text-text-muted font-medium leading-relaxed">{scenario.desc}</p>
                          <div className="space-y-2 pt-4">
                             <div className="flex items-center justify-between text-xs">
                                <span className="font-bold uppercase opacity-50">Vulnerability</span>
                                <span className="font-black text-red-500">{scenario.vuln}</span>
                             </div>
                             <div className="flex items-center justify-between text-xs">
                                <span className="font-bold uppercase opacity-50">Potential Impact</span>
                                <span className="font-black text-primary">{scenario.impact}</span>
                             </div>
                          </div>
                       </CardContent>
                       <CardFooter>
                          <Button className="w-full rounded-2xl h-12 font-bold group-hover:scale-[1.02] transition-transform">Analyze Scenario</Button>
                       </CardFooter>
                    </Card>
                  ))}
               </div>
            </TabsContent>

            {/* Self-Assessment Tab */}
            <TabsContent value="assessment" className="animate-in fade-in slide-in-from-bottom-4 duration-500">
               <Card className="rounded-[3rem] border-border/50 bg-bg-elevated/30 backdrop-blur-xl shadow-2xl overflow-hidden">
                  <CardHeader className="p-12 text-center space-y-4">
                     <CardTitle className="text-4xl font-extrabold">Final Readiness Check</CardTitle>
                     <CardDescription className="text-lg font-medium">Verify your understanding before moving to advanced labs.</CardDescription>
                  </CardHeader>
                  <CardContent className="p-12 pt-0 space-y-4">
                     {[
                        "Can you explain why SOP exists in 30 seconds?",
                        "Do you know the difference between Reflected and Stored XSS?",
                        "Can you identify when a CORS preflight is triggered?",
                        "Can you write a basic CSP policy from scratch?",
                        "Do you understand why CSRF is possible even with SOP?"
                     ].map((check, i) => (
                        <div key={i} className="flex items-center justify-between p-6 rounded-3xl bg-bg-elevated/50 border border-border group hover:border-green-500/30 transition-all">
                           <div className="flex items-center gap-4">
                                     <div className="w-10 h-10 rounded-2xl bg-bg border flex items-center justify-center font-bold text-xs opacity-50 group-hover:opacity-100 group-hover:text-green-600 group-hover:bg-green-500/10 transition-all">0{i+1}</div>
                              <span className="font-bold text-lg tracking-tight">{check}</span>
                           </div>
                           <div className="h-8 w-8 rounded-full border-2 border-border group-hover:border-green-500 group-hover:bg-green-500/10 flex items-center justify-center transition-all">
                              <CheckCircle2 className="h-4 w-4 text-transparent group-hover:text-green-600" />
                           </div>
                        </div>
                     ))}
                  </CardContent>
                  <CardFooter className="p-12 bg-primary text-primary-foreground text-center flex-col gap-6">
                     <h3 className="text-2xl font-bold">Finished the assessment?</h3>
                     <p className="opacity-80 font-medium max-w-xl mx-auto">If you've mastered these concepts, you're ready to experience real-world vulnerabilities in our upcoming interactive labs.</p>
                     <Button asChild size="lg" className="h-14 px-10 rounded-2xl bg-white text-primary hover:bg-white/90 font-black text-lg">
                        <Link to="/interactive">Explore Interactive Labs</Link>
                     </Button>
                  </CardFooter>
               </Card>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-24">
        <div className="container text-center space-y-8">
           <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">Need a Refresher?</h2>
           <p className="text-xl text-text-muted font-medium max-w-2xl mx-auto">Don't rush it. Security is about deep understanding, not just passing tests.</p>
           <div className="flex justify-center gap-4">
              <Button asChild variant="outline" size="lg" className="rounded-2xl border-2 font-bold h-14 px-10">
                 <Link to="/roadmap">Review Roadmap</Link>
              </Button>
              <Button asChild size="lg" className="rounded-2xl font-bold h-14 px-10 shadow-xl shadow-primary/20">
                 <Link to="/browser-security">Back to Basics</Link>
              </Button>
           </div>
        </div>
      </section>
    </div>
  );
};

const ChevronDown = ({ className }: { className?: string }) => (
    <svg 
        className={className} 
        xmlns="http://www.w3.org/2000/svg" 
        width="24" 
        height="24" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round"
    >
        <path d="m6 9 6 6 6-6" />
    </svg>
);

export default Exercises;