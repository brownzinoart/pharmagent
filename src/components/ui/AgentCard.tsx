'use client'

import { Agent } from '@/lib/types'
import { Card, CardContent, CardFooter, CardHeader } from './Card'
import { Badge } from './Badge'
import { Button } from './Button'
import { AgentAvatar } from './AgentAvatar'
import { cn } from '@/lib/utils/cn'
import { Clock, Star, TrendingUp, Shield } from 'lucide-react'

interface AgentCardProps {
  agent: Agent;
  featured?: boolean;
  onClick?: () => void;
  className?: string;
}

export function AgentCard({ agent, featured = false, onClick, className }: AgentCardProps) {
  return (
    <Card 
      variant={featured ? 'agent' : 'interactive'}
      className={cn(
        'cursor-pointer transition-all duration-500 relative overflow-hidden group',
        'bg-gradient-to-br from-white via-white to-gray-50/30',
        'border-2 hover:border-primary-300 hover:shadow-2xl hover:-translate-y-2',
        'backdrop-blur-sm',
        featured && 'ring-2 ring-primary-400 shadow-2xl border-primary-200 scale-105',
        className
      )}
      onClick={onClick}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 right-4 z-10">
          <Badge variant="primary" size="sm" className="animate-pulse">
            <Star className="w-3 h-3 mr-1 fill-current" />
            Featured
          </Badge>
        </div>
      )}
      
      {/* Premium Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 via-transparent to-accent-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      <CardHeader className="pb-4">
        {/* Agent Avatar & Basic Info */}
        <div className="flex items-start space-x-4 relative z-10">
          <div className="relative">
            <AgentAvatar
              variant="professional"
              size="lg"
              initials={agent.name.split(' ').map(n => n[0]).join('')}
              isOnline={true}
            />
            <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center animate-pulse">
              <div className="w-2 h-2 bg-white rounded-full" />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2 mb-1">
              <span className="text-3xl animate-bounce" style={{animationDelay: '0.5s'}}>{agent.icon}</span>
              <h3 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent truncate">
                {agent.name}
              </h3>
            </div>
            <div className="text-sm font-semibold text-primary-600 uppercase tracking-wider mb-2 flex items-center">
              <div className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse" />
              {agent.role} Specialist
            </div>
            <p className="text-sm text-gray-600 leading-relaxed font-medium">
              {agent.tagline}
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="py-0">
        {/* Human Mentor Badge */}
        <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200/60 rounded-xl p-4 mb-4 shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="flex items-center space-x-2 mb-2">
            <div className="relative">
              <Shield className="w-5 h-5 text-green-600" />
              <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-400 rounded-full animate-ping" />
            </div>
            <span className="text-sm font-semibold text-green-800">
              Human Mentor: {agent.humanMentor.name}
            </span>
          </div>
          <p className="text-xs text-green-700 leading-relaxed font-medium">
            {agent.humanMentor.credentials}
          </p>
        </div>

        {/* Personality Preview */}
        <div className="space-y-2 mb-4">
          <div className="text-xs text-gray-700">
            <span className="font-medium">Superpower:</span> {agent.personality.superpower}
          </div>
          <div className="text-xs text-gray-700">
            <span className="font-medium">Coffee Order:</span> {agent.personality.coffeeOrder}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="text-center p-3 bg-gradient-to-br from-primary-50 to-primary-100 rounded-xl border border-primary-200/30 hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-center mb-2">
              <TrendingUp className="w-4 h-4 text-primary-600 mr-1" />
              <span className="text-xs font-semibold text-primary-700">Rating</span>
            </div>
            <div className="text-lg font-bold text-primary-800">{agent.stats.rating}/5</div>
            <div className="flex justify-center mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-2 h-2 ${i < Math.floor(agent.stats.rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} />
              ))}
            </div>
          </div>
          <div className="text-center p-3 bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-xl border border-secondary-200/30 hover:scale-105 transition-transform duration-300">
            <div className="flex items-center justify-center mb-2">
              <Clock className="w-4 h-4 text-secondary-600 mr-1" />
              <span className="text-xs font-semibold text-secondary-700">Projects</span>
            </div>
            <div className="text-lg font-bold text-secondary-800">{agent.stats.projectsCompleted || 0}</div>
          </div>
        </div>

        {/* Recent Learning */}
        {agent.knowledge.recentLearning.length > 0 && (
          <div className="bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200/60 rounded-xl p-4 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-300/20 to-transparent rounded-full transform translate-x-10 -translate-y-10" />
            <div className="flex items-center space-x-2 mb-2 relative z-10">
              <span className="text-blue-600 text-lg animate-pulse">🆕</span>
              <span className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Fresh Knowledge</span>
            </div>
            <p className="text-xs text-blue-600 leading-relaxed font-medium relative z-10">
              {agent.knowledge.recentLearning[0]}
            </p>
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-4">
        <div className="w-full space-y-3">
          {/* Success Metric */}
          <div className="text-center mb-4">
            <Badge variant="success" size="sm" className="animate-pulse shadow-md">
              ⚡ {agent.stats.successMetric}
            </Badge>
          </div>
          
          {/* Pricing & CTA */}
          <div className="flex items-center justify-between bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200">
            <div className="text-left">
              <div className="text-xs text-gray-500 uppercase tracking-wider font-semibold">Starting at</div>
              <div className="text-xl font-bold bg-gradient-to-r from-green-600 to-green-700 bg-clip-text text-transparent">
                ${agent.pricing.baseRate}/hour
              </div>
            </div>
            <Button variant="primary" size="default" className="flex-shrink-0 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
              Work with {agent.name.split(' ')[0]}
            </Button>
          </div>
        </div>
      </CardFooter>
    </Card>
  )
}