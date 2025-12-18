import { Shield, AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface SecurityBadgeProps {
  level: 'high' | 'medium' | 'low' | 'info';
  label?: string;
  showIcon?: boolean;
  className?: string;
}

export const SecurityBadge: React.FC<SecurityBadgeProps> = ({
  level,
  label,
  showIcon = true,
  className = '',
}) => {
  const config = {
    high: {
      bg: 'bg-danger-subtle',
      text: 'text-danger',
      border: 'border-danger/20',
      icon: <AlertTriangle className="h-3.5 w-3.5" />,
    },
    medium: {
      bg: 'bg-warning-subtle',
      text: 'text-warning',
      border: 'border-warning/20',
      icon: <Shield className="h-3.5 w-3.5" />,
    },
    low: {
      bg: 'bg-success-subtle',
      text: 'text-success',
      border: 'border-success/20',
      icon: <CheckCircle className="h-3.5 w-3.5" />,
    },
    info: {
      bg: 'bg-primary-subtle',
      text: 'text-primary',
      border: 'border-primary/20',
      icon: <Info className="h-3.5 w-3.5" />,
    },
  };

  const defaultLabels = {
    high: 'High Risk',
    medium: 'Medium Risk',
    low: 'Low Risk',
    info: 'Info',
  };

  const style = config[level];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${style.bg} ${style.text} ${style.border} ${className}`}
      role="status"
      aria-label={`${defaultLabels[level]}${label ? ': ' + label : ''}`}
    >
      {showIcon && style.icon}
      <span>{label || defaultLabels[level]}</span>
    </span>
  );
};