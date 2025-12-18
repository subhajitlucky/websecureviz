import { Shield, Globe, Share2, Zap, Database, AlertTriangle } from 'lucide-react';
import { FlowDiagram } from '../../components/diagrams/FlowDiagram';
import type { FlowDiagram as FlowDiagramType } from '../../types';
import { TopicLayout } from '../../components/layouts/TopicLayout';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const CORS = () => {
    // CORS Simple Request Flow
    const simpleFlow: FlowDiagramType = {
        id: 'cors-simple-flow',
        title: 'Simple Request Flow',
        description: 'Direct request with origin validation',
        nodes: [
            { id: 'browser', label: 'Browser', type: 'result' },
            { id: 'server', label: 'API Server', type: 'defense' },
        ],
        edges: [
            { from: 'browser', to: 'server', label: 'GET with Origin', type: 'normal' },
            { from: 'server', to: 'browser', label: 'Allow-Origin Header', type: 'allowed' },
        ],
    };

    // Preflight Flow
    const preflightFlow: FlowDiagramType = {
        id: 'cors-preflight-flow',
        title: 'Preflight (OPTIONS) Flow',
        description: 'How browsers check permissions before complex requests',
        nodes: [
            { id: 'browser', label: 'Browser', type: 'result' },
            { id: 'options', label: 'OPTIONS Check', type: 'defense' },
            { id: 'actual', label: 'Actual Request', type: 'normal' },
        ],
        edges: [
            { from: 'browser', to: 'options', label: 'Preflight Check', type: 'normal' },
            { from: 'options', to: 'browser', label: 'Allowed Methods', type: 'allowed' },
            { from: 'browser', to: 'actual', label: 'Sends Data', type: 'normal' },
        ],
    };

    return (
        <TopicLayout
            title="Cross-Origin Resource Sharing (CORS)"
            description="Learn how browsers manage requests between different origins and how to securely share resources across the web."
            icon={<Globe className="h-8 w-8" />}
            category="Web Protocols"
            readTime="12 min read"
            difficulty="Intermediate"
            prevTopic={{ name: "Content Security Policy", path: "/csp" }}
            nextTopic={{ name: "Exercises", path: "/exercises" }}
        >
            {/* Core Concept */}
            <div className="space-y-8 animate-slide-up">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-2xl text-primary">
                        <Share2 className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">Breaking the Sandbox</h2>
                </div>
                <p className="text-xl text-text-muted leading-relaxed font-medium">
                    By default, the <strong>Same-Origin Policy</strong> prevents scripts on one site from accessing data on another. 
                    CORS is the <span className="text-primary font-bold mx-1">standardized mechanism</span> that allows servers to opt-out of this restriction for trusted origins.
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-lg">
                        <CardContent className="pt-8 space-y-4">
                            <h4 className="text-lg font-bold flex items-center gap-2 text-primary uppercase tracking-widest text-xs">
                                <Shield className="h-4 w-4" /> Origin Definition
                            </h4>
                            <p className="text-sm text-text-muted font-medium leading-relaxed">
                                An origin is defined by the <strong>Protocol</strong>, <strong>Host</strong>, and <strong>Port</strong>. 
                                Changing any of these (e.g., http to https) constitutes a cross-origin request.
                            </p>
                        </CardContent>
                    </Card>
                    <Card className="border-border/50 bg-bg-elevated/50 shadow-lg">
                        <CardContent className="pt-8 space-y-4">
                            <h4 className="text-lg font-bold flex items-center gap-2 text-primary uppercase tracking-widest text-xs">
                                <Zap className="h-4 w-4" /> Browser-Led
                            </h4>
                            <p className="text-sm text-text-muted font-medium leading-relaxed">
                                CORS is enforced by the <span className="text-text font-bold">browser</span>, not the server. 
                                The server provides permissions, but the browser decides whether to allow the JS code to see the result.
                            </p>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Simple vs Preflight */}
            <div className="space-y-16 py-16">
                <div className="text-center space-y-4">
                    <h2 className="text-4xl font-extrabold tracking-tight">Two Types of Requests</h2>
                    <p className="text-text-muted text-lg font-medium">Browsers treat different requests with different levels of caution.</p>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    {/* Simple */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                           <Badge variant="secondary" className="px-4 py-1 rounded-full font-bold text-[10px] tracking-widest uppercase">Safe Methods</Badge>
                           <h3 className="text-2xl font-bold">1. Simple Requests</h3>
                        </div>
                        <p className="text-text-muted font-medium leading-relaxed">
                            GET, HEAD, or POST (with simple content-types like <code>text/plain</code>). 
                            The browser sends the request immediately and checks the response headers afterward.
                        </p>
                        <Card className="border-border/50 bg-bg-elevated/30 backdrop-blur-sm overflow-hidden shadow-2xl">
                           <CardContent className="p-8">
                              <FlowDiagram diagram={simpleFlow} />
                           </CardContent>
                        </Card>
                    </div>

                    {/* Preflight */}
                    <div className="space-y-6">
                        <div className="space-y-2">
                           <Badge className="bg-amber-500 hover:bg-amber-600 px-4 py-1 rounded-full font-bold text-[10px] tracking-widest uppercase text-white">Advanced Check</Badge>
                           <h3 className="text-2xl font-bold">2. Preflight Requests</h3>
                        </div>
                        <p className="text-text-muted font-medium leading-relaxed">
                            For complex requests (PUT, DELETE, or custom headers), the browser sends an <code>OPTIONS</code> request <strong>first</strong> to ask permission.
                        </p>
                        <Card className="border-border/50 bg-bg-elevated/30 backdrop-blur-sm overflow-hidden shadow-2xl">
                           <CardContent className="p-8">
                              <FlowDiagram diagram={preflightFlow} />
                           </CardContent>
                        </Card>
                    </div>
                </div>
            </div>

            {/* Critical Headers */}
            <div className="space-y-12 py-16">
                <div className="flex items-center gap-4">
                    <div className="p-3 bg-secondary/10 rounded-2xl text-secondary">
                        <Database className="h-6 w-6" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">The CORS Conversation</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                    {[
                        { h: "Access-Control-Allow-Origin", v: "https://trusted.com", d: "Specifies which origin is allowed to access the resource." },
                        { h: "Access-Control-Allow-Methods", v: "GET, POST, PUT", d: "Lists the HTTP methods allowed for the cross-origin request." },
                        { h: "Access-Control-Allow-Headers", v: "Content-Type, Auth", d: "Lists which custom headers are allowed in the actual request." },
                        { h: "Access-Control-Allow-Credentials", v: "true", d: "Required if the request needs to include cookies or Auth headers." }
                    ].map((item, i) => (
                        <Card key={i} className="border-border/50 bg-bg-elevated/50 hover:border-primary/30 transition-all group">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-primary font-mono text-base font-bold group-hover:text-primary transition-colors">{item.h}</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-3">
                                <code className="text-[10px] bg-secondary/10 text-secondary px-2 py-1 rounded font-bold">{item.v}</code>
                                <p className="text-sm text-text-muted font-medium leading-relaxed">{item.d}</p>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Dynamic Origin Check Example */}
            <div className="space-y-8 py-16">
                <h2 className="text-3xl font-bold tracking-tight text-center">Handling Multiple Origins</h2>
                <Card className="border-border/50 bg-black/5 dark:bg-white/5 overflow-hidden shadow-2xl relative">
                    <div className="absolute top-4 right-6 flex gap-2">
                        <div className="h-2 w-2 rounded-full bg-red-400" />
                        <div className="h-2 w-2 rounded-full bg-amber-400" />
                        <div className="h-2 w-2 rounded-full bg-green-400" />
                    </div>
                    <CardContent className="p-8 font-mono text-sm space-y-4 leading-relaxed">
                        <div className="space-y-2">
                            <span className="text-text-muted">// Server-side check for multiple trusted domains</span><br />
                            <span className="text-secondary font-bold">if (allowedOrigins.includes(req.headers.origin)) {"{"}</span><br />
                            <span className="pl-6 text-primary">res.setHeader(<span className="text-green-500">'Access-Control-Allow-Origin'</span>, req.headers.origin);</span><br />
                            <span className="pl-6 text-primary">res.setHeader(<span className="text-green-500">'Access-Control-Allow-Credentials'</span>, <span className="text-green-500">'true'</span>);</span><br />
                            <span className="text-secondary font-bold">{"}"}</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Common Security Risks */}
            <div className="p-12 md:p-20 rounded-[4rem] bg-red-500/10 border border-red-500/20 space-y-12">
               <div className="space-y-4 text-center">
                  <div className="p-4 bg-red-500 rounded-3xl w-fit mx-auto text-white shadow-xl shadow-red-500/20 mb-6">
                     <AlertTriangle className="h-8 w-8" />
                  </div>
                  <h2 className="text-4xl font-extrabold tracking-tight">CORS Misconfigurations</h2>
                  <p className="text-lg text-text-muted font-medium max-w-2xl mx-auto">Poorly configured CORS can bypass the very protections the browser provides.</p>
               </div>
               
               <div className="grid md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                     <div className="space-y-2">
                        <h4 className="text-2xl font-bold text-red-600">The Wildcard Trap (*)</h4>
                        <p className="text-text-muted font-medium leading-relaxed">
                           Using <code>*</code> as the allowed origin is only safe for public, read-only APIs. 
                           It should <strong>never</strong> be used with <code>Access-Control-Allow-Credentials: true</code>.
                        </p>
                     </div>
                     <div className="space-y-2">
                        <h4 className="text-2xl font-bold text-red-600">Reflecting Any Origin</h4>
                        <p className="text-text-muted font-medium leading-relaxed">
                           Simply echoing the <code>Origin</code> header back to the client without a whitelist allows <strong>any</strong> malicious site to make authenticated requests.
                        </p>
                     </div>
                  </div>
                  <Card className="border-red-200 bg-white/50 dark:bg-black/50 p-8 rounded-3xl backdrop-blur-xl border flex flex-col justify-center">
                     <h4 className="text-xl font-bold mb-4">CORS is NOT a firewall</h4>
                     <p className="text-sm text-text-muted font-medium leading-relaxed space-y-4">
                        <span className="block">1. It doesn't prevent CSRF (use tokens).</span>
                        <span className="block">2. It doesn't prevent server-side attacks.</span>
                        <span className="block">3. It only affects <strong>browsers</strong>. Curl, Postman, and mobile apps ignore CORS.</span>
                     </p>
                  </Card>
               </div>
            </div>
        </TopicLayout>
    );
};

export default CORS;