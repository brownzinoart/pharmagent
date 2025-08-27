import { HTMLAttributes, forwardRef } from 'react'
import { cn } from '@/lib/utils/cn'
import { Badge } from './Badge'

interface HumanValidationBadgeProps extends HTMLAttributes<HTMLDivElement> {
  validated: boolean;
  mentorName?: string;
  size?: 'sm' | 'default' | 'lg';
}

const HumanValidationBadge = forwardRef<HTMLDivElement, HumanValidationBadgeProps>(
  ({ validated, mentorName, size = 'default', className, ...props }, ref) => {
    if (!validated) return null;

    return (
      <div ref={ref} className={cn('inline-flex items-center', className)} {...props}>
        <Badge variant="trust" size={size}>
          <span className="mr-1">👨‍💼</span>
          {mentorName ? `Human-verified by ${mentorName}` : 'Human-verified'}
        </Badge>
      </div>
    );
  }
);

HumanValidationBadge.displayName = 'HumanValidationBadge';

export { HumanValidationBadge };