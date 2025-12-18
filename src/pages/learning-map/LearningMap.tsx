import { Link } from 'react-router-dom';
import { Map, ArrowRight, Shield, AlertTriangle, Lock, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { LEARNING_PATHS } from '../../utils/constants';
import { InfoBox } from '../../components/ui/InfoBox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { cn } from '@/lib/utils';

const LearningMap = () => {
  return (
    <div className="min-h-screen relative pb-20">
      <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-slate-100/[0.02] pointer-events-none" />
      
      {/* Hero Header */}
      <section className="relative pt-20 pb-16 border-b border-border/50 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            <Badge variant="outline" className="px-4 py-1.5 bg-primary/5 text-primary border-primary/20 mb-6 font-bold uppercase tracking-widest text-[10px]">
              <Map className="h-3 w-3 mr-2" />
              Comprehensive Roadmap
            </Badge>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              Master Web Security <span className="text-gradient">Step-by-Step</span>
            </h1>
            <p className="text-xl text-text-muted leading-relaxed max-w-2xl mx-auto font-medium">
              A structured visualization of web security concepts, connecting foundations to advanced defensive architectures.
            </p>
          </div>
        </div>
      </section>

      {/* How to Use - Glassmorphism */}
      <section className="py-12">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <InfoBox type="info" className="bg-bg-elevated/50 backdrop-blur-xl border-primary/20 shadow-xl">
              <div className="space-y-2">
                <h4 className="font-bold text-lg">Your Path to Mastery</h4>
                <p className="text-text-muted leading-relaxed font-medium">
                  Each module is designed to build on the previous one. We recommend completing the Foundation path before diving into specific attacks.
                </p>
              </div>
            </InfoBox>
          </div>
        </div>
      </section>

      {/* Structured Paths - Tabbed Interface */}
      <section className="py-16">
        <div className="container">
          <div className="max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
              <div className="space-y-2">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Structured Paths</h2>
                <p className="text-text-muted font-medium text-lg">Follow a guided curriculum designed by experts.</p>
              </div>
            </div>

            <div className="space-y-8">
              {LEARNING_PATHS.map((path, idx) => (
                <Card key={path.id} className="overflow-hidden border-border/50 bg-bg-elevated/30 backdrop-blur-md hover:shadow-2xl hover:border-primary/30 transition-all duration-500 animate-slide-up group" style={{ animationDelay: `${idx * 100}ms` }}>
                  <div className="grid lg:grid-cols-[1fr_300px] gap-0">
                    <CardContent className="p-8 md:p-10">
                      <div className="flex flex-col md:flex-row md:items-start gap-6">
                        <div className={cn(
                          "w-16 h-16 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg",
                          path.id === 'foundation' ? "bg-blue-500 text-white shadow-blue-500/20" :
                          path.id === 'attacks' ? "bg-red-500 text-white shadow-red-500/20" :
                          "bg-green-500 text-white shadow-green-500/20"
                        )}>
                          {path.id === 'foundation' && <Shield className="h-8 w-8" />}
                          {path.id === 'attacks' && <AlertTriangle className="h-8 w-8" />}
                          {path.id === 'defenses' && <Lock className="h-8 w-8" />}
                        </div>
                        <div className="space-y-4">
                          <div className="space-y-1">
                            <div className="flex items-center gap-3">
                              <h3 className="text-3xl font-bold tracking-tight group-hover:text-primary transition-colors">{path.title}</h3>
                              <Badge variant="secondary" className="px-3 py-1 uppercase text-[10px] tracking-widest font-bold">{path.difficulty}</Badge>
                            </div>
                            <p className="text-text-muted text-lg font-medium leading-relaxed">{path.description}</p>
                          </div>
                          
                          <div className="flex flex-wrap gap-2 pt-2">
                            {path.topics.map((topic) => (
                              <Button key={topic.path} asChild variant="outline" size="sm" className="rounded-xl font-bold hover:bg-primary/5 hover:text-primary hover:border-primary/30 h-10 px-4 group/btn">
                                <Link to={topic.path}>
                                  {topic.name}
                                  <ArrowUpRight className="ml-2 h-3.5 w-3.5 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                                </Link>
                              </Button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                    
                    <CardFooter className="bg-primary/5 dark:bg-white/5 p-8 md:p-10 flex flex-col justify-center items-center gap-6 border-t lg:border-t-0 lg:border-l border-border/50">
                       <div className="text-center space-y-2">
                          <div className="text-xs font-bold uppercase tracking-[0.2em] text-text-muted">Estimated Time</div>
                          <div className="text-2xl font-bold">~{idx === 0 ? '45m' : idx === 1 ? '1.5h' : '1h'}</div>
                       </div>
                       <Button asChild className="w-full h-14 rounded-2xl text-lg font-bold shadow-xl shadow-primary/20">
                        <Link to={path.topics[0].path}>
                          Start Path
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                       </Button>
                    </CardFooter>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Concept Connections - More Visual */}
      <section className="py-24 bg-bg-elevated/20 relative overflow-hidden">
        <div className="container relative z-10">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">The Security Ecosystem</h2>
            <p className="text-text-muted text-xl max-w-2xl mx-auto font-medium">How different security layers interact to protect your applications.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Defense in Depth",
                subtitle: "Foundation → Attacks",
                content: "The Browser Security Model is your first line of defense. Understanding how it fails reveals the true power of XSS.",
                color: "from-blue-500 to-cyan-500",
                icon: <Shield className="h-6 w-6" />
              },
              {
                title: "Automatic Exploitation",
                subtitle: "Cookies → CSRF",
                content: "Browsers prioritize convenience by auto-sending cookies. CSRF exploits this trust to perform unauthorized actions.",
                color: "from-red-500 to-orange-500",
                icon: <AlertTriangle className="h-6 w-6" />
              },
              {
                title: "Modern Hardening",
                subtitle: "CSP + CORS",
                content: "CSP restricts what happens inside your origin, while CORS defines how you share data with others.",
                color: "from-green-500 to-emerald-500",
                icon: <Lock className="h-6 w-6" />
              }
            ].map((item, i) => (
              <Card key={i} className="relative overflow-hidden group hover:scale-[1.02] transition-all duration-500 border-border/50 bg-bg-elevated/50 backdrop-blur-md">
                <div className={cn("absolute top-0 left-0 w-full h-1 bg-gradient-to-r", item.color)} />
                <CardHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary">
                      {item.icon}
                    </div>
                    <div>
                      <CardTitle className="text-xl font-bold">{item.title}</CardTitle>
                      <CardDescription className="text-xs font-bold uppercase tracking-wider text-primary">{item.subtitle}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-text-muted font-medium leading-relaxed">{item.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline / Flow */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Request Lifecycle</h2>
              <p className="text-text-muted text-xl font-medium">Tracing security checks from request to result.</p>
            </div>

            <div className="space-y-4">
              {[
                { title: 'Request Initialization', desc: 'Browser prepares request with cookies, tokens, and origin headers.', status: 'completed' },
                { title: 'CORS Preflight', desc: 'Browser validates cross-origin permissions for non-simple requests.', status: 'current' },
                { title: 'CSP Validation', desc: 'Content Security Policy ensures the source is trusted.', status: 'pending' },
                { title: 'Origin Enforcement', desc: 'Same-Origin Policy isolates sensitive data between origins.', status: 'pending' },
                { title: 'Payload Execution', desc: 'Final response is processed or blocked based on security checks.', status: 'pending' }
              ].map((step, idx) => (
                <div key={idx} className="flex items-center gap-6 p-6 rounded-3xl bg-bg-elevated/30 border border-border/50 hover:bg-bg-elevated/50 transition-all group">
                  <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0 transition-all duration-500 shadow-lg",
                    step.status === 'completed' ? "bg-green-500 text-white shadow-green-500/20" :
                    step.status === 'current' ? "bg-primary text-white shadow-primary/20 animate-pulse" :
                    "bg-border/50 text-text-muted shadow-none"
                  )}>
                    {step.status === 'completed' ? <CheckCircle2 className="h-6 w-6" /> : idx + 1}
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-lg font-bold group-hover:text-primary transition-colors">{step.title}</h4>
                    <p className="text-sm text-text-muted font-medium leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-24">
        <div className="container">
          <div className="max-w-5xl mx-auto p-12 md:p-20 rounded-[3rem] bg-primary text-primary-foreground relative overflow-hidden text-center shadow-2xl shadow-primary/20">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[120px]" />
            </div>
            
            <div className="relative z-10 space-y-8">
              <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight">Choose Your Entry Point</h2>
              <p className="text-xl md:text-2xl text-primary-foreground/80 max-w-3xl mx-auto font-medium">
                Whether you're a complete beginner or an experienced developer, we have a starting point for you.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button asChild size="lg" className="h-16 px-10 text-xl font-bold bg-white text-primary hover:bg-white/90 shadow-2xl">
                  <Link to="/browser-security">Start Foundation</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-16 px-10 text-xl font-bold border-white/20 hover:bg-white/10 text-white shadow-xl">
                  <Link to="/xss">Jump to XSS</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LearningMap;