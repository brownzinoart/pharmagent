import { HTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const progressVariants = cva(
  'h-2 w-full bg-gray-200 rounded-full overflow-hidden',
  {
    variants: {
      size: {
        sm: 'h-1',
        default: 'h-2',
        lg: 'h-3',
        xl: 'h-4',
      },
    },
    defaultVariants: {
      size: 'default',
    },
  }
)

const progressFillVariants = cva(
  'h-full rounded-full transition-all duration-500 ease-out',
  {
    variants: {
      variant: {
        default: 'bg-primary-500',
        success: 'bg-green-500',
        warning: 'bg-orange-500',
        error: 'bg-red-500',
        gradient: 'bg-gradient-to-r from-primary-500 to-accent-500',
      }
    },
    defaultVariants: {
      variant: 'default',
    },
  }
)

interface ProgressBarProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof progressVariants> {
  value: number;
  max?: number;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'gradient';
  showValue?: boolean;
  label?: string;
}

const ProgressBar = forwardRef<HTMLDivElement, ProgressBarProps>(
  ({ value, max = 100, variant = 'default', size, showValue = false, label, className, ...props }, ref) => {
    const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

    return (
      <div ref={ref} className={cn('w-full space-y-1', className)} {...props}>
        {(label || showValue) && (
          <div className="flex justify-between items-center text-sm">
            {label && <span className="text-gray-600">{label}</span>}
            {showValue && <span className="text-gray-600">{Math.round(percentage)}%</span>}
          </div>
        )}
        <div className={progressVariants({ size })}>
          <div 
            className={progressFillVariants({ variant })}
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>
    );
  }
);

ProgressBar.displayName = 'ProgressBar';

export { ProgressBar };