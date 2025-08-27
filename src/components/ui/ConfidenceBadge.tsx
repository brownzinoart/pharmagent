import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils/cn'
import { Badge } from './Badge'

interface ConfidenceBadgeProps extends HTMLAttributes<HTMLDivElement> {
  confidence: number;
  showPercentage?: boolean;
  size?: 'sm' | 'default' | 'lg';
}

const ConfidenceBadge = forwardRef<HTMLDivElement, ConfidenceBadgeProps>(
  ({ confidence, showPercentage = true, size = 'default', className, ...props }, ref) => {
    const getVariant = (conf: number) => {
      if (conf >= 90) return 'success';
      if (conf >= 75) return 'primary';
      if (conf >= 60) return 'warning';
      return 'error';
    };

    const getIcon = (conf: number) => {
      if (conf >= 90) return '✅';
      if (conf >= 75) return '🎯';
      if (conf >= 60) return '⚠️';
      return '❓';
    };

    return (
      <div ref={ref} className={cn('inline-flex items-center space-x-1', className)} {...props}>
        <Badge variant={getVariant(confidence)} size={size}>
          <span className="mr-1">{getIcon(confidence)}</span>
          Confidence: {showPercentage ? `${confidence}%` : confidence}
        </Badge>
      </div>
    );
  }
);

ConfidenceBadge.displayName = 'ConfidenceBadge';

export { ConfidenceBadge };