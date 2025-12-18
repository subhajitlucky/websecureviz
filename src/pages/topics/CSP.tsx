import { Shield, Code2, Eye, Zap, LockKeyhole, AlertTriangle } from 'lucide-react';
import { InfoBox } from '../../components/ui/InfoBox';
import { FlowDiagram } from '../../components/diagrams/FlowDiagram';
import type { FlowDiagram as FlowDiagramType } from '../../types';
import { TopicLayout } from '../../components/layouts/TopicLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const CSP = () => {
    // CSP Flow
    const cspFlow: FlowDiagramType = {
        id: 'csp-flow',
        title: 'CSP Enforcement Flow',
        description: 'How CSP headers control resource loading',
        nodes: [
            { id: 'server', label: 'Web Server', type: 'defense' },
            { id: 'browser', label: 'Victim Browser', type: 'result' },
            { id: 'script', label: 'Trusted Script', type: 'normal' },
            { id: 'attacker', label: 'Inline Script', type: 'attack' },
        ],
        edges: [
            { from: 'server', to: 'browser', label: 'Sends CSP Header', type: 'normal' },
            { from: 'browser', to: 'script', label: 'Allowed (Src Match)', type: 'allowed' },
            { from: 'browser', to: 'attacker', label: 'Blocked (Default Deny)', type: 'blocked' },
        ],
    };

    return (
        <TopicLayout
            title="Content Security Policy (CSP)"
            description="The ultimate safety net for web applications. Learn how to restrict what resources can load and execute on your page."
            icon={<LockKeyhole className="h-8 w-8" />}
            category="Web Defense"
            readTime="15 min read"
            difficulty="Advanced"
            prevTopic={{ name: "CSRF Defense", path: "/csrf" }}
            nextTopic={{ name: "CORS Fundamentals", path: "/cors" }}
        >
            {/* Core Concept */}
            <div className="space-y-8 animate-slide-up">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                        <Shield className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">The Content Fortress</h2>
                </div>
                <p className="text-xl text-text-muted leading-relaxed font-medium">
                    CSP is a declarative security layer that allows site administrators to restrict the resources (such as JavaScript, CSS, Images) that the browser is allowed to load for a given page. 
                    It is the most effective defense against <span className="text-primary font-bold">XSS</span> and <span className="text-primary font-bold">Clickjacking</span>.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-lg">
                        <CardContent className="pt-8 space-y-4">
                            <h4 className="text-lg font-bold flex items-center gap-2 text-primary">
                                <Zap className="h-5 w-5" /> Default Deny
                            </h4>
                            <p className="text-sm text-text-muted font-medium leading-relaxed">
                                CSP works on a "default-deny" principle. Unless you explicitly allow a source, the browser will block it. 
                                This prevents unauthorized scripts from ever executing.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-lg">
                        <CardContent className="pt-8 space-y-4">
                            <h4 className="text-lg font-bold flex items-center gap-2 text-primary">
                                <Eye className="h-5 w-5" /> Reporting Mode
                            </h4>
                            <p className="text-sm text-text-muted font-medium leading-relaxed">
                                You can test your policy without breaking your site using <code>Content-Security-Policy-Report-Only</code>. 
                                Violations are reported to your server but not blocked.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Visual Flow */}
            <div className="space-y-12 py-16">
                <div className="text-center space-y-4">
                    <Badge variant="secondary" className="px-4 py-1 rounded-full font-bold text-[10px] tracking-widest uppercase">Policy Enforcement</Badge>
                    <h2 className="text-4xl font-extrabold tracking-tight">How CSP Protects You</h2>
                </div>
                <Card className="border-border/50 bg-bg-elevated/30 backdrop-blur-sm overflow-hidden shadow-2xl">
                    <CardContent className="p-8 md:p-12">
                        <FlowDiagram diagram={cspFlow} />
                    </CardContent>
                </Card>
            </div>

            {/* Directives Section */}
            <div className="space-y-12 py-16">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-2xl text-secondary">
                        <Code2 className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">Essential Directives</h2>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                    {[
                        { d: "default-src", v: "'self'", desc: "The fallback for other directives. If a specific directive is missing, this is used." },
                        { d: "script-src", v: "'self' https://apis.com", desc: "Controls which JavaScript can execute. Disables inline scripts by default." },
                        { d: "img-src", v: "* data:", desc: "Restricts where images can be loaded from." },
                        { d: "frame-ancestors", v: "'none'", desc: "Prevents other sites from framing yours (Defense against Clickjacking)." }
                    ].map((item, i) => (
                        <Card key={i} className="border-border/50 bg-bg-elevated/50 hover:border-primary/30 transition-all">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-primary font-mono text-lg font-bold">{item.d}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <code className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded font-bold">{item.v}</code>
                                <p className="text-sm text-text-muted font-medium leading-relaxed">{item.desc}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Anatomy of a Strict Policy */}
            <div className="space-y-8 py-16">
                <h2 className="text-3xl font-bold tracking-tight text-center">A Modern, Strict Policy</h2>
                <Card className="border-border/50 bg-black/5 dark:bg-white/5 overflow-hidden shadow-2xl">
                    <CardContent className="p-8 font-mono text-sm space-y-4 leading-loose">
                        <div>
                            <span className="text-primary font-bold">Content-Security-Policy:</span><br />
                            <span className="pl-6 text-text-muted">default-src 'none';</span><br />
                            <span className="pl-6 text-secondary font-bold">script-src 'self' 'nonce-rAnd0m';</span><br />
                            <span className="pl-6 text-text-muted">style-src 'self';</span><br />
                            <span className="pl-6 text-text-muted">img-src 'self' https://images.com;</span><br />
                            <span className="pl-6 text-text-muted">connect-src 'self' https://api.com;</span><br />
                            <span className="pl-6 text-text-muted">base-uri 'self';</span><br />
                            <span className="pl-6 text-text-muted">form-action 'self';</span><br />
                            <span className="pl-6 text-red-500 font-bold">frame-ancestors 'none';</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Key Concepts - Nonce and Strict-Dynamic */}
            <div className="grid md:grid-cols-2 gap-8 py-16">
                <div className="space-y-6">
                   <h3 className="text-2xl font-bold flex items-center gap-3">
                      <div className="p-2 bg-amber-500/10 rounded-xl text-amber-600 font-mono text-sm font-bold">NONCE</div>
                      What is a Nonce?
                   </h3>
                   <p className="text-text-muted font-medium leading-relaxed">
                      A "Number used ONCE". You generate a random string on the server for every request and include it in both your CSP header and your script tags. 
                      Even if an attacker injects a script, they won't know the current nonce, so the browser will block it.
                   </p>
                   <div className="bg-bg-elevated p-6 rounded-3xl border border-border/50 font-mono text-xs">
                      &lt;script <span className="text-primary">nonce="rAnd0m"</span>&gt;<br />
                      &nbsp;&nbsp;console.log("Safe script!");<br />
                      &lt;/script&gt;
                   </div>
                </div>
                <div className="space-y-6">
                   <h3 className="text-2xl font-bold flex items-center gap-3">
                      <div className="p-2 bg-purple-500/10 rounded-xl text-purple-600 font-mono text-sm font-bold">STRICT</div>
                      Strict Dynamic
                   </h3>
                   <p className="text-text-muted font-medium leading-relaxed">
                      This keyword tells the browser that if a trusted script (validated by nonce or hash) loads another script, that second script should also be trusted. 
                      This makes deploying CSP much easier in modern, complex web apps.
                   </p>
                   <InfoBox type="info" title="Implementation Tip">
                      Combine <code>'strict-dynamic'</code> with a nonce-based policy for the best balance of security and maintainability.
                   </InfoBox>
                </div>
            </div>

            {/* Final Caution */}
            <div className="p-12 md:p-16 rounded-[4rem] bg-red-500/10 border border-red-500/20 text-center space-y-8">
               <div className="p-4 bg-red-500 rounded-3xl w-fit mx-auto text-white shadow-xl shadow-red-500/20">
                  <AlertTriangle className="h-8 w-8" />
               </div>
               <div className="space-y-4">
                  <h2 className="text-3xl font-extrabold tracking-tight">CSP is NOT a Panacea</h2>
                  <p className="text-lg text-text-muted font-medium max-w-2xl mx-auto">
                     While CSP is incredibly powerful, it's a <strong>defense-in-depth</strong> mechanism. 
                     It should never be your <em>only</em> defense. You must still focus on proper output encoding and input validation.
                  </p>
               </div>
               <Button asChild variant="outline" className="rounded-full border-2 border-red-500 text-red-600 hover:bg-red-500 hover:text-white font-extrabold h-12 px-8">
                  <Link to="/cors">Continue to CORS</Link>
               </Button>
            </div>
        </TopicLayout>
    );
};

export default CSP;