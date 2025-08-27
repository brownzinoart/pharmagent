import { HTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const badgeVariants = cva(
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'border border-gray-200 bg-gray-50 text-gray-700',
        primary: 'bg-primary-100 text-primary-800 border border-primary-200',
        secondary: 'bg-secondary-100 text-secondary-800 border border-secondary-200',
        accent: 'bg-accent-100 text-accent-800 border border-accent-200',
        success: 'bg-green-100 text-green-800 border border-green-200',
        warning: 'bg-orange-100 text-orange-800 border border-orange-200',
        error: 'bg-red-100 text-red-800 border border-red-200',
        trust: 'bg-pharma-trust/10 text-pharma-trust border border-pharma-trust/20',
        innovation: 'bg-pharma-innovation/10 text-pharma-innovation border border-pharma-innovation/20',
        professional: 'bg-pharma-professional/10 text-pharma-professional border border-pharma-professional/20',
        outline: 'border border-gray-300 text-gray-700 bg-transparent',
        solid: 'bg-gray-900 text-gray-50 border-transparent',
      },
      size: {
        sm: 'px-2 py-0.5 text-xs',
        default: 'px-2.5 py-0.5 text-xs',
        lg: 'px-3 py-1 text-sm',
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(badgeVariants({ variant, size }), className)}
        {...props}
      />
    )
  }
)

Badge.displayName = 'Badge'

export { Badge, badgeVariants }