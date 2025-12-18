import { Shield, Lock, Globe, Zap, Fingerprint, Terminal } from 'lucide-react';
import { FlowDiagram } from '../../components/diagrams/FlowDiagram';
import type { FlowDiagram as FlowDiagramType } from '../../types';
import { TopicLayout } from '../../components/layouts/TopicLayout';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const BrowserSecurity = () => {
    // SOP Flow
    const sopFlow: FlowDiagramType = {
        id: 'sop-flow',
        title: 'Same-Origin Policy (SOP)',
        description: 'How browsers isolate data between origins',
        nodes: [
            { id: 'site-a', label: 'Site A (Trusted)', type: 'defense' },
            { id: 'site-b', label: 'Site B (Attacker)', type: 'source' },
            { id: 'browser', label: 'Victim Browser', type: 'result' },
        ],
        edges: [
            { from: 'site-b', to: 'browser', label: 'Script Runs', type: 'normal' },
            { from: 'browser', to: 'site-a', label: 'Access Blocked', type: 'blocked' },
        ],
    };

    return (
        <TopicLayout
            title="Browser Security Model"
            description="Understand the fundamental security principles that keep the modern web isolated and safe, centered around the Same-Origin Policy."
            icon={<Shield className="h-8 w-8" />}
            category="Fundamentals"
            readTime="10 min read"
            difficulty="Beginner"
            prevTopic={{ name: "Learning Map", path: "/roadmap" }}
            nextTopic={{ name: "XSS Mastery", path: "/xss" }}
        >
            {/* Core Concept */}
            <div className="space-y-8 animate-slide-up">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                        <Lock className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">The Foundation of Trust</h2>
                </div>
                <p className="text-xl text-text-muted leading-relaxed font-medium">
                    The modern web is built on a "shared" browser environment. Without a strong security model, 
                    a malicious site could easily peek into your bank account or read your emails in another tab. 
                    This isolation is governed by the <span className="text-primary font-bold">Same-Origin Policy</span>.
                </p>
            </div>

            {/* The Origin Definition */}
            <div className="py-16 space-y-12">
                <div className="text-center space-y-4">
                    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">What is an Origin?</h2>
                    <p className="text-text-muted text-lg font-medium max-w-2xl mx-auto">The basic unit of isolation in the browser.</p>
                </div>
                
                <div className="max-w-3xl mx-auto">
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-2xl overflow-hidden group">
                        <CardHeader className="bg-primary py-8 text-center text-primary-foreground">
                            <div className="font-mono text-xl md:text-3xl font-bold tracking-tight">
                                <span className="opacity-60 italic">https://</span>
                                <span className="text-white">example.com</span>
                                <span className="opacity-60 italic">:443</span>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border/50">
                                {[
                                    { label: "Protocol", value: "https", desc: "The scheme used for communication." },
                                    { label: "Host", value: "example.com", desc: "The domain name or IP address." },
                                    { label: "Port", value: "443", desc: "The network port (default for https)." }
                                ].map((part, i) => (
                                    <div key={i} className="p-8 space-y-2 text-center group-hover:bg-primary/5 transition-all">
                                        <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{part.label}</div>
                                        <div className="text-2xl font-black tracking-tight">{part.value}</div>
                                        <p className="text-xs text-text-muted font-medium">{part.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                    <div className="mt-8 flex justify-center gap-4">
                        <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">Match = Same Origin</Badge>
                        <Badge variant="outline" className="text-red-600 border-red-200 bg-red-50">Mismatch = Cross Origin</Badge>
                    </div>
                </div>
            </div>

            {/* Same-Origin Policy Visualization */}
            <div className="space-y-12 py-16">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-2xl text-secondary">
                        <Fingerprint className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">The Same-Origin Policy (SOP)</h2>
                </div>
                <p className="text-lg text-text-muted font-medium leading-relaxed max-w-3xl">
                    SOP is a critical security mechanism that restricts how a document or script loaded from one origin can interact with a resource from another origin. 
                    It helps isolate potentially malicious documents, reducing possible attack vectors.
                </p>
                <Card className="border-border/50 bg-bg-elevated/30 backdrop-blur-sm overflow-hidden shadow-2xl">
                    <CardContent className="p-8 md:p-12">
                        <FlowDiagram diagram={sopFlow} />
                    </CardContent>
                </Card>
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-lg">
                        <CardContent className="pt-8 space-y-4">
                            <h4 className="text-lg font-bold text-red-500">What SOP Blocks</h4>
                            <ul className="space-y-3 font-medium text-text-muted text-sm">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500" /> AJAX/Fetch requests to different origins</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500" /> Accessing another site's DOM (via iframes)</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500" /> Reading cookies/LocalStorage from other origins</li>
                            </ul>
                        </CardContent>
                    </Card>
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-lg">
                        <CardContent className="pt-8 space-y-4">
                            <h4 className="text-lg font-bold text-green-500">What SOP Allows</h4>
                            <ul className="space-y-3 font-medium text-text-muted text-sm">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Loading external scripts via <code>&lt;script&gt;</code> tags</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Displaying images/media from other origins</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Navigating to different origins (links)</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Key Mechanisms */}
            <div className="space-y-12 py-16">
               <h2 className="text-3xl font-bold tracking-tight text-center">Modern Isolation Layers</h2>
               <div className="grid md:grid-cols-3 gap-6">
                   {[
                       { t: "Process Isolation", icon: <Terminal className="h-5 w-5" />, c: "Modern browsers run different origins in separate operating system processes to mitigate Spectre-like side-channel attacks." },
                       { t: "Sandbox Model", icon: <Zap className="h-5 w-5" />, c: "Web content is executed in a highly restricted environment with no direct access to your local files or OS." },
                       { t: "Site Isolation", icon: <Globe className="h-5 w-5" />, c: "A security feature that ensures pages from different sites are put into different processes, each restricted to that site." }
                   ].map((feat, i) => (
                       <Card key={i} className="border-border/50 bg-bg-elevated/50 shadow-md">
                           <CardContent className="pt-8 space-y-4">
                               <div className="p-2 w-fit rounded-lg bg-primary/10 text-primary">{feat.icon}</div>
                               <h4 className="font-bold">{feat.t}</h4>
                               <p className="text-xs text-text-muted font-medium leading-relaxed">{feat.c}</p>
                           </CardContent>
                       </Card>
                   ))}
               </div>
            </div>

            {/* Final Thought */}
            <div className="p-12 md:p-16 rounded-[4rem] bg-primary text-primary-foreground space-y-8 text-center relative overflow-hidden shadow-2xl">
               <div className="absolute top-0 left-0 w-full h-full bg-grid-slate-100/[0.05] pointer-events-none" />
               <div className="relative z-10 space-y-6">
                  <h2 className="text-4xl font-extrabold tracking-tight">Ready to break things?</h2>
                  <p className="text-xl text-primary-foreground/80 font-medium max-w-2xl mx-auto">
                     Now that you understand how the browser <strong>protects</strong> users, 
                     it's time to learn how those protections are <strong>bypassed</strong>.
                  </p>
                  <Button asChild size="lg" className="h-16 px-10 text-xl font-bold bg-white text-primary hover:bg-white/90 rounded-2xl shadow-2xl">
                     <Link to="/xss">Explore XSS Attacks</Link>
                  </Button>
               </div>
            </div>
        </TopicLayout>
    );
};

export default BrowserSecurity;