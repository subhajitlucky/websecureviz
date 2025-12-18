import { Clock, Zap, Sparkles, Rocket } from 'lucide-react';
import { Card, CardContent } from './card';
import { Badge } from './badge';

interface ComingSoonBannerProps {
  message?: string;
  features?: string[];
  className?: string;
}

export const ComingSoonBanner: React.FC<ComingSoonBannerProps> = ({
  message = 'Interactive labs are coming soon!',
  features = [],
  className = '',
}) => {
  return (
    <Card
      className={`relative overflow-hidden border-primary/20 bg-bg-elevated/30 backdrop-blur-xl shadow-2xl ${className}`}
      role="status"
      aria-live="polite"
    >
      <div className="absolute top-0 right-0 p-8 opacity-5">
        <Rocket className="h-48 w-48 -rotate-12" />
      </div>
      
      <CardContent className="p-8 md:p-12 relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          {/* Header */}
          <div className="space-y-4">
            <Badge variant="outline" className="px-4 py-1 bg-primary/10 text-primary border-primary/20 animate-pulse font-bold tracking-[0.2em] uppercase text-[10px]">
              Coming Soon
            </Badge>
            <div className="flex items-center justify-center gap-4">
              <div className="p-3 bg-primary/10 rounded-2xl">
                <Clock className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-text tracking-tight">{message}</h3>
              <div className="p-3 bg-secondary/10 rounded-2xl">
                <Zap className="h-6 w-6 text-secondary" />
              </div>
            </div>
          </div>

          {/* Features */}
          {features.length > 0 && (
            <div className="w-full max-w-lg">
              <div className="flex items-center justify-center gap-2 mb-6">
                <div className="h-px w-8 bg-border" />
                <p className="text-xs font-bold text-text-muted uppercase tracking-[0.3em] flex items-center">
                  <Sparkles className="h-3 w-3 mr-2 text-primary" />
                  Upcoming Modules
                </p>
                <div className="h-px w-8 bg-border" />
              </div>
              <div className="grid sm:grid-cols-2 gap-3 text-left">
                {features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 p-4 bg-bg-elevated/80 rounded-2xl border border-border group hover:border-primary/40 transition-all duration-300"
                  >
                    <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary font-bold text-xs group-hover:bg-primary group-hover:text-white transition-colors">
                      {idx + 1}
                    </div>
                    <span className="text-sm text-text/90 font-bold tracking-tight">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="pt-8 border-t border-border/50 w-full max-w-sm">
            <p className="text-sm font-bold text-text-muted">
              We're currently perfecting the <span className="text-primary">interactive environment</span> to ensure the best learning experience.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};