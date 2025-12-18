import { Link } from 'react-router-dom';
import { Shield, ArrowRight, BookOpen, Lock, Award, Code2, ChevronRight, Zap, Target, MousePointer2 } from 'lucide-react';
import { SECURITY_TOPICS, LEARNING_PATHS } from '../../utils/constants';
import { TopicCard } from '../../components/ui/TopicCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';

const Home = () => {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 dot-pattern opacity-30 pointer-events-none" />
      <div className="hero-glow opacity-50" />
      
      {/* 
       * HERO SECTION
       * Immersive, High-Impact
       */}
      <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto text-center animate-fade-in">
            {/* Animated Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-bold mb-8 border border-primary/20 backdrop-blur-sm shadow-sm animate-bounce-slow">
              <Zap className="h-4 w-4 fill-primary" />
              <span>Next-Gen Security Education</span>
            </div>

            {/* Main Title with Gradient and Animation */}
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              <span className="block text-text">Visualize the</span>
              <span className="text-gradient">Invisible Threats</span>
            </h1>

            {/* Subtitle with better typography */}
            <p className="text-xl md:text-2xl text-text-muted max-w-3xl mx-auto mb-10 leading-relaxed font-medium">
              A visual-first learning platform for web security. Master complex vulnerabilities through 
              <span className="text-primary mx-1">interactive flows</span> and 
              <span className="text-secondary mx-1">professional diagrams</span>.
            </p>

            {/* Elevated CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
              <Button asChild size="lg" className="h-14 px-8 text-lg font-bold shadow-xl shadow-primary/20 group">
                <Link to="/roadmap">
                  Get Started
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-14 px-8 text-lg font-bold border-2">
                <Link to="/about">
                  Explore Method
                </Link>
              </Button>
            </div>

            {/* Trust Marks / Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
              {[
                { label: "Visual-First", icon: <MousePointer2 className="h-4 w-4" />, color: "text-blue-500" },
                { label: "Beginner Friendly", icon: <Award className="h-4 w-4" />, color: "text-green-500" },
                { label: "Expert Content", icon: <Target className="h-4 w-4" />, color: "text-red-500" },
                { label: "Open Source", icon: <Code2 className="h-4 w-4" />, color: "text-purple-500" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-bg-elevated/50 border border-border/50 backdrop-blur-sm shadow-sm">
                  <span className={stat.color}>{stat.icon}</span>
                  <span className="text-xs font-bold uppercase tracking-wider text-text-muted">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-secondary/10 rounded-full blur-3xl opacity-20 pointer-events-none" />
      </section>

      {/* 
       * LEARNING PATHS - Using Shadcn Cards
       */}
      <section className="py-24 bg-bg-elevated/30 relative">
        <div className="container">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Structured Learning Paths</h2>
            <p className="text-text-muted text-xl max-w-2xl mx-auto">
              Choose your journey from foundational concepts to advanced defensive patterns.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {LEARNING_PATHS.map((path) => (
              <Card key={path.id} className="relative overflow-hidden group hover:shadow-2xl transition-all duration-500 border-border/50 bg-bg-elevated/50 backdrop-blur-md flex flex-col">
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${
                  path.id === 'foundation' ? 'from-blue-500 to-cyan-500' :
                  path.id === 'attacks' ? 'from-red-500 to-orange-500' :
                  'from-green-500 to-emerald-500'
                }`} />
                
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`p-3 rounded-2xl ${
                      path.id === 'foundation' ? 'bg-blue-500/10 text-blue-600' :
                      path.id === 'attacks' ? 'bg-red-500/10 text-red-600' :
                      'bg-green-500/10 text-green-600'
                    }`}>
                      {path.id === 'foundation' && <BookOpen className="h-6 w-6" />}
                      {path.id === 'attacks' && <Shield className="h-6 w-6" />}
                      {path.id === 'defenses' && <Lock className="h-6 w-6" />}
                    </div>
                    <CardTitle className="text-2xl font-bold">{path.title}</CardTitle>
                  </div>
                  <CardDescription className="text-base text-text-muted leading-relaxed">
                    {path.description}
                  </CardDescription>
                </CardHeader>
                
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="capitalize px-3 py-1">{path.difficulty}</Badge>
                    {path.prerequisites.length > 0 && (
                      <Badge variant="outline" className="text-orange-500 border-orange-200">
                        Prerequisites: {path.prerequisites.length}
                      </Badge>
                    )}
                  </div>
                </CardContent>
                
                <CardFooter className="pt-6 border-t border-border/50">
                  <Button asChild variant="ghost" className="w-full justify-between font-bold group">
                    <Link to={path.topics[0].path}>
                      Start Path
                      <ChevronRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 
       * SECURITY TOPICS GRID
       */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-slate-100/[0.02]" />
        <div className="container relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Core Vulnerabilities</h2>
              <p className="text-text-muted text-xl max-w-2xl">
                Explore individual security concepts with visual breakdowns and interactive flows.
              </p>
            </div>
            <Button variant="outline" asChild className="font-bold border-2">
              <Link to="/roadmap">View All Topics</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SECURITY_TOPICS.map((topic, idx) => (
              <TopicCard key={topic.path} topic={topic} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 
       * FEATURE SHOWCASE
       */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-[120px]" />
        </div>
        
        <div className="container relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-16">The Visual Advantage</h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
            {[
              {
                icon: <Code2 className="h-8 w-8" />,
                title: "Visual Logic",
                description: "Complex attacks decoded into simple, step-by-step visual sequences."
              },
              {
                icon: <Zap className="h-8 w-8" />,
                title: "Interactive Labs",
                description: "Experience the impact of vulnerabilities in safe, guided environments."
              },
              {
                icon: <Shield className="h-8 w-8" />,
                title: "Defensive Mindset",
                description: "Learn not just how to exploit, but how to architect robust defenses."
              },
              {
                icon: <Award className="h-8 w-8" />,
                title: "Professional Grade",
                description: "Content aligned with OWASP Top 10 and industry standards."
              }
            ].map((feature, i) => (
              <div key={i} className="space-y-4 group">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-3xl backdrop-blur-xl mb-4 group-hover:scale-110 transition-transform duration-500 border border-white/20">
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold">{feature.title}</h3>
                <p className="text-primary-foreground/80 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 
       * FINAL CALL TO ACTION
       */}
      <section className="py-32 bg-bg relative">
        <div className="container">
          <div className="max-w-5xl mx-auto relative group">
            {/* Glow Effect */}
            <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-primary rounded-[3rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            
            <div className="relative bg-bg-elevated border border-border/50 rounded-[2.5rem] overflow-hidden">
              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="p-8 md:p-16 space-y-8">
                  <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                    Ready to start your <span className="text-gradient">journey</span>?
                  </h2>
                  <p className="text-xl text-text-muted leading-relaxed">
                    Join a community of developers and security enthusiasts mastering the web, one visual at a time.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button asChild size="lg" className="h-14 px-10 text-lg font-bold shadow-xl shadow-primary/20">
                      <Link to="/roadmap">Get Started Now</Link>
                    </Button>
                  </div>
                </div>
                <div className="hidden md:block bg-gradient-to-br from-primary/5 to-secondary/5 h-full relative overflow-hidden">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                    <Shield className="h-64 w-64 text-primary/10 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;