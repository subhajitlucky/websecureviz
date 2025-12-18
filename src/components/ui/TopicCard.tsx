import { Link } from 'react-router-dom';
import { ArrowRight, Lock, CheckCircle, ShieldAlert, Zap } from 'lucide-react';
import type { SecurityTopic } from '../../types';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from './card';
import { Badge } from './badge';

interface TopicCardProps {
  topic: SecurityTopic;
  index?: number;
}

export const TopicCard: React.FC<TopicCardProps> = ({ topic }) => {
  const getTopicIcon = (name: string) => {
    const map: Record<string, string> = {
      'Cross-Site Scripting (XSS)': 'XSS',
      'Cross-Site Request Forgery (CSRF)': 'CSRF',
      'Content Security Policy (CSP)': 'CSP',
      'Cross-Origin Resource Sharing (CORS)': 'CORS',
      'Browser Security Model': 'BROWSER'
    };
    return map[name] || 'TOPIC';
  };

  return (
    <Link
      to={topic.path}
      className="group block h-full focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-xl"
      aria-label={`Learn about ${topic.name}`}
    >
      <Card className="h-full flex flex-col border-border/50 bg-bg-elevated/50 backdrop-blur-sm hover:shadow-2xl hover:border-primary/50 transition-all duration-500 overflow-hidden relative">
        {/* Animated accent */}
        <div className="absolute top-0 left-0 w-2 h-full bg-primary/20 group-hover:bg-primary transition-colors duration-500" />
        
        <CardHeader className="pl-8 pb-4">
          <div className="flex items-start justify-between gap-3 mb-4">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <Badge variant="outline" className="font-mono bg-primary/5 text-primary border-primary/20">
                  {getTopicIcon(topic.name)}
                </Badge>
                {topic.status === 'complete' ? (
                  <Badge variant="default" className="bg-green-500 hover:bg-green-600 gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Ready
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="gap-1 opacity-70">
                    <Lock className="h-3 w-3" />
                    Soon
                  </Badge>
                )}
              </div>
              <CardTitle className="text-2xl font-bold tracking-tight group-hover:text-primary transition-colors duration-300">
                {topic.name}
              </CardTitle>
            </div>
            
            {topic.riskLevel && (
              <div className="pt-1">
                 <ShieldAlert className={`h-6 w-6 ${
                   topic.riskLevel === 'high' ? 'text-red-500' : 
                   topic.riskLevel === 'medium' ? 'text-amber-500' : 
                   'text-green-500'
                 }`} />
              </div>
            )}
          </div>
        </CardHeader>

        <CardContent className="pl-8 flex-grow">
          <ul className="space-y-2.5 mb-6">
            {topic.covers.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start text-sm text-text-muted font-medium">
                <div className="mr-3 mt-1.5 w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          {topic.visuals && topic.visuals.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Zap className="h-3.5 w-3.5 text-secondary" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-text-muted/70">
                  Interactive Modules
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {topic.visuals.slice(0, 3).map((visual, idx) => (
                  <Badge
                    key={idx}
                    variant="secondary"
                    className="text-[10px] bg-secondary/5 text-secondary border-secondary/10"
                  >
                    {visual}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </CardContent>

        <CardFooter className="pl-8 pt-6 border-t border-border/40 bg-bg/20">
          <div className="flex items-center justify-between w-full group/footer">
            <span className="text-sm font-bold text-primary tracking-wide uppercase">
              Start Learning
            </span>
            <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center group-hover/footer:bg-primary group-hover/footer:text-white transition-all duration-300">
              <ArrowRight className="h-4 w-4 transform group-hover/footer:translate-x-0.5" />
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};