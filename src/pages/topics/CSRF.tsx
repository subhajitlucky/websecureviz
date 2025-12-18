import { Shield, Lock, Cookie, Send, CheckCircle2, AlertTriangle, Zap } from 'lucide-react';
import { InfoBox } from '../../components/ui/InfoBox';
import { FlowDiagram } from '../../components/diagrams/FlowDiagram';
import type { FlowDiagram as FlowDiagramType } from '../../types';
import { TopicLayout } from '../../components/layouts/TopicLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CSRF = () => {
    // CSRF Attack Flow
    const csrfFlow: FlowDiagramType = {
        id: 'csrf-attack-flow',
        title: 'CSRF Attack Flow',
        description: 'How forged requests exploit automatic cookie sending',
        nodes: [
            { id: 'attacker', label: 'Attacker Site', type: 'source' },
            { id: 'victim', label: 'Victim Browser', type: 'result' },
            { id: 'target', label: 'Target API', type: 'defense' },
        ],
        edges: [
            { from: 'attacker', to: 'victim', label: 'Malicious Link', type: 'normal' },
            { from: 'victim', to: 'target', label: 'Sends with Cookies', type: 'attack' },
        ],
    };

    // Defense Flow
    const csrfDefenseFlow: FlowDiagramType = {
        id: 'csrf-defense-flow',
        title: 'CSRF Token Defense',
        description: 'How tokens prevent forged requests',
        nodes: [
            { id: 'server', label: 'Server', type: 'defense' },
            { id: 'form', label: 'Form with Token', type: 'normal' },
            { id: 'attacker', label: 'Attacker', type: 'source' },
        ],
        edges: [
            { from: 'server', to: 'form', label: 'Embeds Token', type: 'normal' },
            { from: 'attacker', to: 'server', label: 'No Token → Blocked', type: 'blocked' },
        ],
    };

    return (
        <TopicLayout
            title="Cross-Site Request Forgery (CSRF)"
            description="Understand how attackers trick users into performing unwanted actions on a web application where they are currently authenticated."
            icon={<Send className="h-8 w-8" />}
            category="Web Attacks"
            readTime="10 min read"
            difficulty="Intermediate"
            prevTopic={{ name: "XSS Mastery", path: "/xss" }}
            nextTopic={{ name: "Content Security Policy", path: "/csp" }}
        >
            {/* Core Concept */}
            <div className="space-y-8 animate-slide-up">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                        <Cookie className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">The Problem of Implicit Trust</h2>
                </div>
                <p className="text-xl text-text-muted leading-relaxed font-medium">
                    CSRF exploits the fact that browsers automatically include credentials (like cookies) with every request to a site. 
                    An attacker can't <span className="text-primary font-bold">see</span> the response, but they can <span className="text-primary font-bold">trigger</span> the action.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-lg">
                        <CardContent className="pt-8 space-y-4">
                            <div className="p-3 w-fit rounded-2xl bg-red-500/10 text-red-500"><AlertTriangle className="h-6 w-6" /></div>
                            <h4 className="text-lg font-bold">What Attackers Can Do</h4>
                            <ul className="space-y-3 font-medium text-text-muted text-sm">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500" /> Change user passwords</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500" /> Transfer funds or make purchases</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-red-500" /> Delete user data or accounts</li>
                            </ul>
                        </CardContent>
                    </Card>
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-lg">
                        <CardContent className="pt-8 space-y-4">
                            <div className="p-3 w-fit rounded-2xl bg-blue-500/10 text-blue-500"><Shield className="h-6 w-6" /></div>
                            <h4 className="text-lg font-bold">What Attackers CANNOT Do</h4>
                            <ul className="space-y-3 font-medium text-text-muted text-sm">
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Read the server response</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Steal cookies directly (that's XSS)</li>
                                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Bypass modern SameSite cookie policies</li>
                            </ul>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Attack Visualization */}
            <div className="space-y-12 py-16">
                <div className="text-center space-y-4">
                    <Badge variant="secondary" className="px-4 py-1 rounded-full font-bold text-[10px] tracking-widest uppercase">Visual breakdown</Badge>
                    <h2 className="text-4xl font-extrabold tracking-tight">How the Attack Happens</h2>
                </div>
                <Card className="border-border/50 bg-bg-elevated/30 backdrop-blur-sm overflow-hidden shadow-2xl">
                    <CardContent className="p-8 md:p-12">
                        <FlowDiagram diagram={csrfFlow} />
                    </CardContent>
                </Card>
                <InfoBox type="warning" title="Crucial Requirement">
                    The victim must have an active session (cookie) with the target website for the attack to succeed.
                </InfoBox>
            </div>

            {/* Defense Strategy: Tokens */}
            <div className="space-y-12 py-16">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-green-500/10 rounded-2xl text-green-600">
                        <Lock className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">The CSRF Token Defense</h2>
                </div>
                <p className="text-lg text-text-muted font-medium leading-relaxed">
                    The most robust defense is requiring a unique, secret, and unpredictable token for every state-changing request. 
                    Since an attacker cannot read the response, they cannot obtain the token.
                </p>
                <Card className="border-border/50 bg-bg-elevated/30 backdrop-blur-sm overflow-hidden shadow-2xl">
                    <CardContent className="p-8 md:p-12">
                        <FlowDiagram diagram={csrfDefenseFlow} />
                    </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                        <h4 className="font-bold text-primary flex items-center gap-2 uppercase tracking-widest text-xs">
                           <Zap className="h-4 w-4" /> Implementation
                        </h4>
                        <div className="rounded-3xl bg-black/5 dark:bg-white/5 p-6 space-y-4 font-mono text-sm">
                            <div className="space-y-1">
                                <div className="text-[10px] text-text-muted uppercase">1. Generate Token</div>
                                <code className="block text-primary">token = crypto.random(32)</code>
                            </div>
                            <div className="space-y-1">
                                <div className="text-[10px] text-text-muted uppercase">2. Store in Session</div>
                                <code className="block text-secondary">req.session.token = token</code>
                            </div>
                            <div className="space-y-1">
                                <div className="text-[10px] text-text-muted uppercase">3. Validate on Post</div>
                                <code className="block text-green-500">if (req.body.token !== session.token) block()</code>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <h4 className="font-bold text-primary flex items-center gap-2 uppercase tracking-widest text-xs">
                           <Shield className="h-4 w-4" /> Additional Layers
                        </h4>
                        <ul className="space-y-4 font-bold text-sm">
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-5 w-5 rounded-full bg-green-500 flex-shrink-0 flex items-center justify-center text-white"><CheckCircle2 className="h-3 w-3" /></div>
                                <div>
                                    <span>SameSite Cookie Attribute</span>
                                    <p className="text-xs text-text-muted font-medium mt-1">Set to 'Strict' or 'Lax' to prevent cookies from being sent in cross-site contexts.</p>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <div className="mt-1 h-5 w-5 rounded-full bg-green-500 flex-shrink-0 flex items-center justify-center text-white"><CheckCircle2 className="h-3 w-3" /></div>
                                <div>
                                    <span>Custom Request Headers</span>
                                    <p className="text-xs text-text-muted font-medium mt-1">APIs can require custom headers (like X-Requested-With) which browsers don't allow cross-site without CORS.</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Common Pitfalls Section */}
            <div className="p-12 md:p-20 rounded-[4rem] bg-amber-500/10 border border-amber-500/20 space-y-12">
                <div className="space-y-4">
                    <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Common Pitfalls</h2>
                    <p className="text-lg text-text-muted font-medium">Avoiding these mistakes that render CSRF protection useless.</p>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                    {[
                        { t: "Using GET for state changes", d: "CSRF protection only applies to POST/PUT/DELETE. Never use GET for actions like /delete-user?id=1." },
                        { t: "Skipping token validation", d: "Generating tokens is useless if the server doesn't strictly validate them on every request." },
                        { t: "Leaking tokens in URLs", d: "Tokens in GET parameters can be leaked via Referer headers or browser history." },
                        { t: "Relying ONLY on Referer", d: "The Referer header can be spoofed or stripped by some browsers/proxies." }
                    ].map((item, i) => (
                        <div key={i} className="flex gap-4 group">
                            <div className="mt-1 h-6 w-6 rounded-full bg-amber-500/20 text-amber-600 flex-shrink-0 flex items-center justify-center font-bold text-xs">!</div>
                            <div className="space-y-1">
                                <div className="font-bold text-lg group-hover:text-amber-600 transition-colors">{item.t}</div>
                                <p className="text-text-muted text-sm font-medium leading-relaxed">{item.d}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </TopicLayout>
    );
};

// Internal components
// const CheckCircle2 = ({ className }: { className?: string }) => (
//     <svg 
//         className={className} 
//         xmlns="http://www.w3.org/2000/svg" 
//         width="24" 
//         height="24" 
//         viewBox="0 0 24 24" 
//         fill="none" 
//         stroke="currentColor" 
//         strokeWidth="4" 
//         strokeLinecap="round" 
//         strokeLinejoin="round"
//     >
//         <path d="M20 6 9 17l-5-5" />
//     </svg>
// );

export default CSRF;