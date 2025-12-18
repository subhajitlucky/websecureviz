import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, BookOpen, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TopicLayoutProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  readTime: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  children: React.ReactNode;
  prevTopic?: { name: string; path: string };
  nextTopic?: { name: string; path: string };
}

export const TopicLayout: React.FC<TopicLayoutProps> = ({
  title,
  description,
  icon,
  category,
  readTime,
  difficulty,
  children,
  prevTopic,
  nextTopic,
}) => {
  return (
    <div className="min-h-screen bg-bg relative">
      {/* Background Decor */}
      <div className="absolute inset-0 bg-grid-slate-900/[0.02] dark:bg-grid-slate-100/[0.02] pointer-events-none" />
      
      {/* Topic Hero */}
      <section className="relative pt-20 pb-16 border-b border-border/50">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="container relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center gap-6 mb-8">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shadow-xl shadow-primary/5">
                {icon}
              </div>
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2 items-center">
                  <Badge variant="secondary" className="px-3 py-0.5 rounded-full font-bold uppercase tracking-widest text-[10px]">
                    {category}
                  </Badge>
                  <span className="text-text-muted text-xs font-bold">•</span>
                  <div className="flex items-center gap-1.5 text-text-muted text-xs font-bold uppercase tracking-wider">
                    <Clock className="h-3.5 w-3.5" />
                    {readTime}
                  </div>
                  <span className="text-text-muted text-xs font-bold">•</span>
                  <Badge variant="outline" className={cn(
                    "px-3 py-0.5 rounded-full font-bold uppercase tracking-widest text-[10px]",
                    difficulty === 'Beginner' ? "text-green-500 border-green-500/20 bg-green-500/10" :
                    difficulty === 'Intermediate' ? "text-amber-500 border-amber-500/20 bg-amber-500/10" :
                    "text-red-500 border-red-500/20 bg-red-500/10"
                  )}>
                    {difficulty}
                  </Badge>
                </div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
                  {title}
                </h1>
              </div>
            </div>
            <p className="text-xl md:text-2xl text-text-muted font-medium leading-relaxed max-w-3xl">
              {description}
            </p>
            
            <div className="flex flex-wrap gap-3 mt-8">
              <Button variant="outline" size="sm" className="rounded-full font-bold h-10 px-5">
                <Share2 className="h-4 w-4 mr-2" />
                Share Topic
              </Button>
              <Button variant="outline" size="sm" className="rounded-full font-bold h-10 px-5">
                <BookOpen className="h-4 w-4 mr-2" />
                Mark as Read
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container py-16">
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-slate dark:prose-invert max-w-none space-y-16">
            {children}
          </div>

          {/* Navigation Between Topics */}
          <div className="mt-24 pt-12 border-t border-border/50 grid md:grid-cols-2 gap-6">
            {prevTopic ? (
              <Link to={prevTopic.path} className="group">
                <div className="p-6 rounded-3xl bg-bg-elevated/30 border border-border/50 hover:border-primary/30 transition-all duration-300 h-full flex flex-col justify-between gap-4">
                  <div className="flex items-center gap-2 text-text-muted font-bold text-xs uppercase tracking-widest">
                    <ArrowLeft className="h-3.5 w-3.5 group-hover:-translate-x-1 transition-transform" />
                    Previous Topic
                  </div>
                  <div className="text-xl font-bold group-hover:text-primary transition-colors">
                    {prevTopic.name}
                  </div>
                </div>
              </Link>
            ) : <div />}

            {nextTopic ? (
              <Link to={nextTopic.path} className="group">
                <div className="p-6 rounded-3xl bg-bg-elevated/30 border border-border/50 hover:border-primary/30 transition-all duration-300 h-full flex flex-col justify-between gap-4 items-end text-right">
                  <div className="flex items-center gap-2 text-text-muted font-bold text-xs uppercase tracking-widest">
                    Next Topic
                    <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="text-xl font-bold group-hover:text-primary transition-colors">
                    {nextTopic.name}
                  </div>
                </div>
              </Link>
            ) : <div />}
          </div>
        </div>
      </div>
    </div>
  );
};

