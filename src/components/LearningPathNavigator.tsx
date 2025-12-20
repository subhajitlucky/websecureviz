import { Link, useLocation } from 'react-router-dom';
import { learningPath } from '../data/learningPath';
import { CheckCircle2, Circle, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';
import { Button } from './ui/button';
import { useState } from 'react';
import { useProgress } from '../hooks/useProgress';
import { ModeToggle } from './mode-toggle';

export function LearningPathNavigator() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const { completedSteps } = useProgress();

  const toggleOpen = () => setIsOpen(!isOpen);

  return (
    <>
      <div className="md:hidden fixed top-4 right-4 z-50">
        <Button variant="outline" size="icon" onClick={toggleOpen}>
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      <div className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 bg-background border-r transform transition-transform duration-200 ease-in-out md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b">
            <h2 className="text-lg font-bold tracking-tight">WebSecureViz</h2>
            <p className="text-xs text-muted-foreground mt-1">Interactive Security Learning</p>
          </div>
          
          <div className="flex-1 overflow-y-auto py-4">
            <nav className="space-y-1 px-2">
              <Link
                 to="/"
                 onClick={() => setIsOpen(false)}
                 className={cn(
                   "flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                   location.pathname === "/" 
                     ? "bg-primary/10 text-primary" 
                     : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                 )}
              >
                <div className="w-4" />
                <span>Home</span>
              </Link>

              <div className="my-4 px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Learning Path
              </div>

              {learningPath.steps.map((step) => {
                const isActive = location.pathname === step.path;
                const isCompleted = completedSteps.includes(step.step);

                return (
                  <Link
                    key={step.step}
                    to={step.path}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "flex items-start gap-3 px-3 py-2 text-sm font-medium rounded-md transition-colors relative",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )}
                  >
                    <div className="mt-0.5">
                      {isCompleted ? (
                        <CheckCircle2 className="h-4 w-4 text-green-500" />
                      ) : (
                        <Circle className={cn("h-4 w-4", isActive ? "text-primary" : "text-muted-foreground/40")} />
                      )}
                    </div>
                    <div className="flex-1">
                      <span className="block">{step.title}</span>
                      {isActive && (
                        <span className="block text-xs mt-1 opacity-80 font-normal">
                          {step.estimatedTime}
                        </span>
                      )}
                    </div>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t bg-muted/20 space-y-4">
             <div className="flex items-center justify-between text-xs text-muted-foreground">
                <span>Progress</span>
                <span>{Math.round((completedSteps.length / learningPath.steps.length) * 100)}%</span>
             </div>
             <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary transition-all duration-500"
                  style={{ width: `${(completedSteps.length / learningPath.steps.length) * 100}%` }}
                />
             </div>
             <div className="flex justify-between items-center pt-2 border-t border-muted-foreground/10">
                <span className="text-xs text-muted-foreground">Theme</span>
                <ModeToggle />
             </div>
          </div>
        </div>
      </div>
      
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
