import { HTMLAttributes, forwardRef } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils/cn'

const avatarVariants = cva(
  'inline-flex items-center justify-center font-medium rounded-full ring-2 ring-white shadow-sm',
  {
    variants: {
      variant: {
        default: 'bg-gray-100 text-gray-600',
        primary: 'bg-primary-100 text-primary-700',
        secondary: 'bg-secondary-100 text-secondary-700',
        accent: 'bg-accent-100 text-accent-700',
        professional: 'bg-pharma-professional/10 text-pharma-professional ring-pharma-professional/20',
        trust: 'bg-pharma-trust/10 text-pharma-trust ring-pharma-trust/20',
        innovation: 'bg-pharma-innovation/10 text-pharma-innovation ring-pharma-innovation/20',
      },
      size: {
        sm: 'h-8 w-8 text-xs',
        default: 'h-12 w-12 text-sm',
        lg: 'h-16 w-16 text-base',
        xl: 'h-20 w-20 text-lg',
      },
      status: {
        online: 'ring-green-500 ring-2',
        offline: 'ring-gray-300 ring-1',
        busy: 'ring-orange-500 ring-2',
        away: 'ring-yellow-500 ring-2',
      }
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
      status: 'online',
    },
  }
)

interface AgentAvatarProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof avatarVariants> {
  src?: string;
  alt?: string;
  initials?: string;
  isOnline?: boolean;
}

const AgentAvatar = forwardRef<HTMLDivElement, AgentAvatarProps>(
  ({ className, variant, size, status, src, alt, initials, isOnline = true, ...props }, ref) => {
    return (
      <div className="relative inline-block">
        <div
          ref={ref}
          className={cn(avatarVariants({ variant, size }), className)}
          {...props}
        >
          {src ? (
            <img
              src={src}
              alt={alt}
              className="h-full w-full rounded-full object-cover"
            />
          ) : (
            <span>{initials}</span>
          )}
        </div>
        
        {/* Status indicator */}
        {isOnline && (
          <div className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full border-2 border-white bg-green-500"></div>
        )}
      </div>
    )
  }
)

AgentAvatar.displayName = 'AgentAvatar'

export { AgentAvatar, avatarVariants }