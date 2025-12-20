import { Button } from "../components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight, Play } from "lucide-react";

const sims = [
  {
    title: "SOP Visualizer",
    desc: "Visualize how browsers block cross-origin reads.",
    path: "/browser-security",
    color: "bg-blue-500"
  },
  {
    title: "CORS Preflight",
    desc: "Simulate OPTIONS requests and server headers.",
    path: "/cors",
    color: "bg-purple-500"
  },
  {
    title: "XSS Attack Flow",
    desc: "See how reflected scripts execute in the browser.",
    path: "/xss",
    color: "bg-red-500"
  },
  {
    title: "CSRF Scenario",
    desc: "Watch how cookies are auto-attached to forged requests.",
    path: "/csrf",
    color: "bg-yellow-500"
  },
  {
    title: "CSP Builder",
    desc: "Construct a security policy and test it against resources.",
    path: "/csp",
    color: "bg-green-500"
  }
];

export default function Simulations() {
  return (
    <div className="space-y-8 pb-20">
      <div className="space-y-2">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">Simulation Library</h1>
        <p className="text-xl text-muted-foreground">
          Quick access to all interactive visualizations available in the curriculum.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sims.map((sim, i) => (
          <div key={i} className="group relative overflow-hidden rounded-xl border bg-card text-card-foreground shadow transition-all hover:shadow-md">
             <div className={`h-2 w-full ${sim.color}`} />
             <div className="p-6">
                <h3 className="font-semibold text-lg mb-2 flex items-center gap-2">
                  <Play className="h-4 w-4" /> {sim.title}
                </h3>
                <p className="text-sm text-muted-foreground mb-6">
                  {sim.desc}
                </p>
                <Button variant="secondary" className="w-full group-hover:bg-primary group-hover:text-white transition-colors" asChild>
                   <Link to={sim.path}>
                     Launch Simulation <ArrowRight className="ml-2 h-4 w-4" />
                   </Link>
                </Button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}
