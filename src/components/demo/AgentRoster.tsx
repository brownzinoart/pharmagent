'use client'

import { useState } from 'react'
import { Agent } from '@/lib/types'
import { AgentCard } from '../ui/AgentCard'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import agentsData from '@/data/demo/agents.json'
import { cn } from '@/lib/utils/cn'

const AGENT_CATEGORIES = [
  { id: 'all', name: 'All Agents', icon: '🎯' },
  { id: 'MLR', name: 'MLR & Compliance', icon: '🛡️' },
  { id: 'Strategy', name: 'Strategy & Planning', icon: '🧠' },
  { id: 'Creative', name: 'Creative & Content', icon: '✨' },
] as const;

interface AgentRosterProps {
  onAgentSelect?: (agent: Agent) => void;
  className?: string;
}

export function AgentRoster({ onAgentSelect, className }: AgentRosterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const agents = agentsData as Agent[];
  
  const filteredAgents = selectedCategory === 'all' 
    ? agents 
    : agents.filter(agent => agent.role === selectedCategory);

  const featuredAgents = agents.filter(agent => 
    ['mlr-sarah', 'strategy-marcus'].includes(agent.id)
  );

  const handleAgentClick = (agent: Agent) => {
    onAgentSelect?.(agent);
  };

  return (
    <div className={cn('min-h-screen bg-gradient-to-br from-primary-50 via-white to-accent-50', className)}>
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-40 h-40 bg-primary-200/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-60 right-32 w-60 h-60 bg-accent-200/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '1s'}} />
        <div className="absolute bottom-40 left-1/3 w-32 h-32 bg-secondary-200/20 rounded-full blur-3xl animate-pulse" style={{animationDelay: '2s'}} />
      </div>
      
      <div className="container mx-auto px-6 py-8 relative z-10">
        
        {/* Premium Header */}
        <div className="text-center mb-16 relative">
          <div className="mb-6">
            <Badge variant="primary" size="lg" className="mb-4 animate-bounce">
              🚀 AI-Powered Pharma Expertise
            </Badge>
          </div>
          <h1 className="text-6xl font-black bg-gradient-to-r from-gray-900 via-primary-700 to-accent-600 bg-clip-text text-transparent mb-6 leading-tight">
            Enhance Your Expertise
            <br />
            <span className="text-5xl">Across Disciplines</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed font-medium mb-8">
            Choose your <span className="font-bold text-primary-600">human-backed AI specialist</span> to build confidence, strengthen agency relationships, 
            and accelerate your professional growth. Each agent is powered by <span className="font-bold text-accent-600">10+ years of expertise</span>.
          </p>
          
          {/* Key Stats */}
          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">97%</div>
              <div className="text-sm text-gray-600 font-medium">Success Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary-600">24/7</div>
              <div className="text-sm text-gray-600 font-medium">Availability</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-accent-600">10+</div>
              <div className="text-sm text-gray-600 font-medium">Years Experience</div>
            </div>
          </div>
        </div>

        {/* Featured Agents - Premium Showcase */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <Badge variant="primary" size="lg" className="mb-4 animate-pulse shadow-lg">
              ⭐ Perfect for First-Time Users
            </Badge>
            <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
              Start Here - Most Popular Agents
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our top-rated specialists, trusted by <span className="font-bold text-primary-600">500+ pharmaceutical professionals</span>
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {featuredAgents.map((agent, index) => (
              <div 
                key={agent.id} 
                className="transform hover:scale-105 transition-all duration-500"
                style={{animationDelay: `${index * 0.2}s`}}
              >
                <AgentCard 
                  agent={agent}
                  featured={true}
                  onClick={() => handleAgentClick(agent)}
                  className="h-full"
                />
              </div>
            ))}
          </div>
        </section>

        {/* Category Tabs - Enhanced */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
              Complete Expert Squad
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Browse our full roster of industry specialists, each with deep domain expertise
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {AGENT_CATEGORIES.map(category => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? 'primary' : 'outline'}
                size="lg"
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'flex items-center space-x-2 shadow-md hover:shadow-lg transition-all duration-300',
                  selectedCategory === category.id && 'ring-2 ring-primary-300 scale-105'
                )}
              >
                <span className="text-lg">{category.icon}</span>
                <span className="font-semibold">{category.name}</span>
              </Button>
            ))}
          </div>

          {/* Agent Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {filteredAgents.map(agent => (
              <AgentCard 
                key={agent.id}
                agent={agent}
                onClick={() => handleAgentClick(agent)}
                featured={featuredAgents.some(fa => fa.id === agent.id)}
              />
            ))}
          </div>

          {/* Empty State */}
          {filteredAgents.length === 0 && (
            <div className="text-center py-12">
              <div className="text-4xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                No agents found in this category
              </h3>
              <p className="text-gray-600">
                Try selecting a different category or view all agents.
              </p>
            </div>
          )}
        </section>

        {/* Quick Win Templates - Premium CTA */}
        <section className="mt-20 bg-gradient-to-r from-green-50 via-emerald-50 to-teal-50 rounded-3xl p-10 shadow-2xl border border-green-200/50 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 left-0 w-40 h-40 bg-green-400 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-0 w-60 h-60 bg-emerald-400 rounded-full blur-3xl" />
          </div>
          
          <div className="text-center mb-10 relative z-10">
            <Badge variant="success" size="lg" className="mb-4 animate-bounce">
              ⚡ Rapid Results
            </Badge>
            <h3 className="text-3xl font-bold bg-gradient-to-r from-green-700 to-emerald-700 bg-clip-text text-transparent mb-4">
              Need Something Fast? Quick Wins Available
            </h3>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto font-medium">
              Get expert deliverables in <span className="font-bold text-green-600">under 30 minutes</span> with these popular templates
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
            <div className="bg-white rounded-2xl p-6 border-2 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-4 animate-pulse">🛡️</div>
              <h4 className="font-bold text-gray-900 mb-2 text-lg">MLR Review Template</h4>
              <p className="text-sm text-gray-600 mb-4 font-medium">30-minute emergency prep</p>
              <Badge variant="success" size="sm" className="shadow-sm">Sarah Chen</Badge>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border-2 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-4 animate-pulse" style={{animationDelay: '0.2s'}}>🧠</div>
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Brand Strategy Framework</h4>
              <p className="text-sm text-gray-600 mb-4 font-medium">1-hour strategic clarity</p>
              <Badge variant="success" size="sm" className="shadow-sm">Marcus Rivera</Badge>
            </div>
            
            <div className="bg-white rounded-2xl p-6 border-2 border-green-200 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="text-4xl mb-4 animate-pulse" style={{animationDelay: '0.4s'}}>✨</div>
              <h4 className="font-bold text-gray-900 mb-2 text-lg">Creative Brief Template</h4>
              <p className="text-sm text-gray-600 mb-4 font-medium">45-minute messaging guide</p>
              <Badge variant="success" size="sm" className="shadow-sm">Maya Patel</Badge>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}