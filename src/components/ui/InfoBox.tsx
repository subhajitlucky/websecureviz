import { Info, AlertTriangle, Lightbulb, CheckCircle, AlertOctagon } from 'lucide-react';

interface InfoBoxProps {
  type: 'info' | 'warning' | 'highlight' | 'success' | 'danger';
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export const InfoBox: React.FC<InfoBoxProps> = ({
  type,
  title,
  children,
  className = '',
}) => {
  const config = {
    info: {
      icon: <Info className="h-5 w-5 text-primary" />,
      border: 'border-primary',
      bg: 'bg-primary/5',
      darkBg: 'dark:bg-primary/10',
    },
    warning: {
      icon: <AlertTriangle className="h-5 w-5 text-warning" />,
      border: 'border-warning',
      bg: 'bg-warning/5',
      darkBg: 'dark:bg-warning/10',
    },
    danger: {
      icon: <AlertOctagon className="h-5 w-5 text-danger" />,
      border: 'border-danger',
      bg: 'bg-danger/5',
      darkBg: 'dark:bg-danger/10',
    },
    highlight: {
      icon: <Lightbulb className="h-5 w-5 text-secondary" />,
      border: 'border-secondary',
      bg: 'bg-secondary/5',
      darkBg: 'dark:bg-secondary/10',
    },
    success: {
      icon: <CheckCircle className="h-5 w-5 text-success" />,
      border: 'border-success',
      bg: 'bg-success/5',
      darkBg: 'dark:bg-success/10',
    },
  };

  const style = config[type];

  return (
    <div
      className={`p-4 rounded-lg border-l-4 ${style.border} ${style.bg} ${style.darkBg} ${className}`}
      role="note"
      aria-label={title || type}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{style.icon}</div>
        <div className="flex-1">
          {title && (
            <h4 className="font-bold text-text mb-1">{title}</h4>
          )}
          <div className="text-sm text-text/90 leading-relaxed">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};