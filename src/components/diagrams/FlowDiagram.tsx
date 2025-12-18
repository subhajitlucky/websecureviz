import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, RotateCw } from 'lucide-react';
import type { FlowDiagram as FlowDiagramType } from '../../types';

interface FlowDiagramProps {
  diagram: FlowDiagramType;
  showControls?: boolean;
  autoPlay?: boolean;
}

export const FlowDiagram: React.FC<FlowDiagramProps> = ({
  diagram,
  showControls = true,
  autoPlay = false,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  const steps = diagram.edges.map((edge, idx) => ({
    ...edge,
    id: `step-${idx}`,
    fromNode: diagram.nodes.find((n) => n.id === edge.from),
    toNode: diagram.nodes.find((n) => n.id === edge.to),
  }));

  const totalSteps = steps.length;

  const nextStep = () => setCurrentStep((prev) => (prev + 1) % totalSteps);
  const prevStep = () => setCurrentStep((prev) => (prev - 1 + totalSteps) % totalSteps);
  const togglePlay = () => setIsPlaying(!isPlaying);
  const reset = () => { setCurrentStep(0); setIsPlaying(false); };

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => nextStep(), 2000);
    return () => clearInterval(interval);
  }, [isPlaying, currentStep]);

  const getNodeStyle = (type: string) => {
    const styles = {
      source: 'bg-primary text-primary-foreground border-primary/30',
      attack: 'bg-danger text-white border-danger/30',
      defense: 'bg-success text-white border-success/30',
      result: 'bg-warning text-white border-warning/30',
      normal: 'bg-bg-elevated text-text border-border',
      request: 'bg-secondary text-secondary-foreground border-secondary/30',
    };
    return styles[type as keyof typeof styles] || styles.source;
  };

  const getEdgeStyle = (type?: string) => {
    const styles = {
      blocked: 'text-danger font-bold',
      allowed: 'text-success font-bold',
      normal: 'text-text-muted',
    };
    return styles[type as keyof typeof styles] || 'text-primary';
  };

  return (
    <div className="flow-diagram animate-slide-up" role="figure" aria-label={diagram.title}>
      {/* Header */}
      <div className="mb-6">
        <h4 className="text-xl font-bold text-text mb-2 flex items-center gap-2">
          <span className="w-2 h-2 bg-primary rounded-full" />
          {diagram.title}
        </h4>
        <p className="text-sm text-text-muted">{diagram.description}</p>
      </div>

      {/* Visual Flow */}
      <div className="relative">
        <div className="flex flex-wrap items-center justify-center gap-3 my-6 p-6 bg-bg-elevated rounded-lg border border-border">
          {steps.map((step, idx) => {
            const isActive = idx === currentStep;
            const isPast = idx < currentStep;

            return (
              <div key={step.id} className="flex items-center gap-3">
                {step.fromNode && (
                  <div
                    className={`flow-node ${getNodeStyle(step.fromNode.type)} ${
                      isActive || isPast ? 'opacity-100 scale-105' : 'opacity-40 scale-95'
                    } transition-all duration-300`}
                  >
                    {step.fromNode.label}
                  </div>
                )}

                <div
                  className={`flow-arrow ${getEdgeStyle(step.type)} ${
                    isActive ? 'scale-125 font-bold text-primary' : isPast ? 'opacity-100' : 'opacity-30'
                  } transition-all duration-300 text-lg`}
                >
                  {step.type === 'blocked' ? '✕' : step.type === 'allowed' ? '✓' : '→'}
                </div>

                {step.toNode && (
                  <div
                    className={`flow-node ${getNodeStyle(step.toNode.type)} ${
                      isActive || isPast ? 'opacity-100 scale-105' : 'opacity-40 scale-95'
                    } transition-all duration-300`}
                  >
                    {step.toNode.label}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Active Step Description */}
        {steps[currentStep]?.label && (
          <div className="absolute inset-x-0 -bottom-6 text-center">
            <div className="inline-block bg-primary/10 text-primary border border-primary/30 rounded-md py-2 px-6 font-semibold text-sm">
              {steps[currentStep].label}
            </div>
          </div>
        )}
      </div>

      {/* Controls */}
      {showControls && totalSteps > 1 && (
        <div className="flex items-center justify-center gap-2 mt-8 pt-4 border-t border-border">
          <button
            onClick={prevStep}
            className="btn-ghost btn-sm"
            disabled={currentStep === 0}
          >
            <ChevronLeft className="h-4 w-4" />
            Prev
          </button>

          <span className="px-3 py-1 bg-bg-elevated border border-border rounded-md font-mono text-sm font-semibold">
            {currentStep + 1} / {totalSteps}
          </span>

          <button
            onClick={nextStep}
            className="btn-ghost btn-sm"
            disabled={currentStep === totalSteps - 1}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            onClick={togglePlay}
            className={`btn-ghost btn-sm ${isPlaying ? 'bg-primary/10 text-primary' : ''}`}
          >
            {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
          </button>

          <button onClick={reset} className="btn-ghost btn-sm">
            <RotateCw className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Legend */}
      <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs">
        {[
          { color: 'bg-primary', label: 'Source' },
          { color: 'bg-danger', label: 'Attack' },
          { color: 'bg-success', label: 'Defense' },
          { color: 'bg-warning', label: 'Result' },
          { color: 'bg-secondary', label: 'Request' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
            <span className="text-text-muted">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};