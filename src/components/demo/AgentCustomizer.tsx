'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Agent, AgentCustomization } from '@/lib/types'
import { useDemoStore, useSelectedAgent } from '@/lib/store/demo-store'
import { Card, CardContent, CardHeader, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { AgentAvatar } from '../ui/AgentAvatar'
import { cn } from '@/lib/utils/cn'
import { ArrowLeft, ArrowRight, Palette, MessageCircle, Target, Smile } from 'lucide-react'

const AVATAR_OPTIONS = [
  { id: 'professional-1', name: 'Corporate Pro', emoji: '👩‍💼' },
  { id: 'professional-2', name: 'Creative Expert', emoji: '👨‍🎨' },
  { id: 'professional-3', name: 'Strategic Leader', emoji: '👩‍💻' },
  { id: 'professional-4', name: 'Academic Authority', emoji: '👨‍🔬' },
];

const COMMUNICATION_STYLES = [
  {
    id: 'encouraging-teacher' as const,
    name: 'Encouraging Teacher',
    description: 'Patient, supportive, helps you learn and grow confidence',
    icon: '🎓'
  },
  {
    id: 'direct-efficient' as const, 
    name: 'Direct & Efficient',
    description: 'Quick answers, bullet points, gets straight to what you need',
    icon: '⚡'
  },
  {
    id: 'collaborative-detailed' as const,
    name: 'Collaborative Partner', 
    description: 'Works through problems together, explains reasoning',
    icon: '🤝'
  },
];

const SUPPORT_INTENSITY = [
  {
    id: 'learning-mode' as const,
    name: 'Learning Mode',
    description: 'Focus on teaching and skill development',
    icon: '📚'
  },
  {
    id: 'active-partner' as const,
    name: 'Active Partner',
    description: 'Balance of guidance and doing work together',
    icon: '🤝'
  },
  {
    id: 'expert-level' as const,
    name: 'Expert Level',
    description: 'Advanced insights, assumes you know the basics',
    icon: '🎯'
  },
];

const HUMOR_LEVELS = [
  {
    id: 'professional-only' as const,
    name: 'Strictly Professional',
    description: 'All business, no casual conversation',
    icon: '📊'
  },
  {
    id: 'light-professional' as const,
    name: 'Light Professional',
    description: 'Friendly with occasional appropriate humor',
    icon: '😊'
  },
  {
    id: 'friendly-casual' as const,
    name: 'Friendly & Casual',
    description: 'Warm personality with natural conversational flow',
    icon: '😄'
  },
];

const LEARNING_GOALS = [
  { id: 'mlr-confidence', name: 'Build MLR meeting confidence' },
  { id: 'strategic-contribution', name: 'Contribute to strategy discussions' },
  { id: 'cross-team-value', name: 'Add value across departments' },
  { id: 'career-acceleration', name: 'Accelerate career growth' },
  { id: 'client-presentations', name: 'Excel in client presentations' },
  { id: 'regulatory-mastery', name: 'Master regulatory compliance' },
];

interface AgentCustomizerProps {
  className?: string;
}

export function AgentCustomizer({ className }: AgentCustomizerProps) {
  const router = useRouter();
  const selectedAgent = useSelectedAgent();
  const { updateCustomization } = useDemoStore();
  
  const [customization, setCustomization] = useState<AgentCustomization>({
    avatar: 'professional-1',
    communicationStyle: 'encouraging-teacher',
    supportIntensity: 'active-partner',
    humorLevel: 'light-professional',
    primaryFocus: 'strategic-growth',
    learningGoals: ['mlr-confidence', 'strategic-contribution'],
  });

  // If no agent selected, redirect back to agents
  useEffect(() => {
    if (!selectedAgent) {
      router.push('/demo/agents');
    }
  }, [selectedAgent, router]);

  if (!selectedAgent) {
    return null;
  }

  const handleSave = () => {
    updateCustomization(customization);
    router.push('/demo/sow');
  };

  const handleGoBack = () => {
    router.push('/demo/agents');
  };

  const toggleLearningGoal = (goalId: string) => {
    setCustomization(prev => ({
      ...prev,
      learningGoals: prev.learningGoals.includes(goalId)
        ? prev.learningGoals.filter(g => g !== goalId)
        : [...prev.learningGoals, goalId]
    }));
  };

  return (
    <div className={cn('min-h-screen bg-gradient-to-br from-primary-50 to-white', className)}>
      <div className="max-w-7xl mx-auto p-6">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="outline" onClick={handleGoBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Agents
          </Button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">Customize Your Agent</h1>
            <p className="text-gray-600">Make {selectedAgent.name} work perfectly for you</p>
          </div>
          <div className="w-24"></div> {/* Spacer for centering */}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Live Preview - Left Side */}
          <div className="space-y-6">
            <div className="sticky top-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">
                Meet Your Customized Agent
              </h2>
              
              <Card variant="elevated" size="lg">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <AgentAvatar
                      variant="professional"
                      size="xl"
                      initials={selectedAgent.name.split(' ').map(n => n[0]).join('')}
                    />
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900">{selectedAgent.name}</h3>
                      <p className="text-primary-600 font-medium">
                        Your {selectedAgent.role} Partner
                      </p>
                      <Badge variant="trust" size="sm" className="mt-1">
                        Human-backed by {selectedAgent.humanMentor.name}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  {/* Preview Message */}
                  <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                    <div className="flex items-start space-x-3">
                      <AgentAvatar
                        variant="professional"
                        size="default"
                        initials={selectedAgent.name.split(' ')[0][0]}
                      />
                      <div className="flex-1">
                        <div className="bg-white rounded-2xl p-3 shadow-sm">
                          <p className="text-sm text-gray-800">
                            {customization.communicationStyle === 'encouraging-teacher' && 
                              "Hey there! Ready to dive into some MLR work together? I&apos;m here to help you feel confident and learn as we go. What would you like to tackle first? 🎓"
                            }
                            {customization.communicationStyle === 'direct-efficient' && 
                              "Ready to get to work. What&apos;s your priority today? I&apos;ll give you clear, actionable guidance to get it done efficiently. ⚡"
                            }
                            {customization.communicationStyle === 'collaborative-detailed' && 
                              "Great to work with you! Let&apos;s break down your challenge together and work through the best approach step by step. What&apos;s on your mind? 🤝"
                            }
                          </p>
                        </div>
                        <div className="flex items-center mt-2 text-xs text-gray-500">
                          <span>Confidence: 95%</span>
                          <span className="mx-2">•</span>
                          <span>Response style: {COMMUNICATION_STYLES.find(s => s.id === customization.communicationStyle)?.name}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Customization Summary */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Communication Style:</span>
                      <Badge variant="outline" size="sm">
                        {COMMUNICATION_STYLES.find(s => s.id === customization.communicationStyle)?.name}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Support Level:</span>
                      <Badge variant="outline" size="sm">
                        {SUPPORT_INTENSITY.find(s => s.id === customization.supportIntensity)?.name}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Learning Goals:</span>
                      <Badge variant="primary" size="sm">
                        {customization.learningGoals.length} selected
                      </Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
          
          {/* Customization Controls - Right Side */}
          <div className="space-y-8">
            
            {/* Avatar Selection */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Palette className="w-5 h-5 mr-2" />
                  Choose Avatar Style
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3">
                  {AVATAR_OPTIONS.map(avatar => (
                    <button
                      key={avatar.id}
                      onClick={() => setCustomization(prev => ({ ...prev, avatar: avatar.id }))}
                      className={cn(
                        'p-4 rounded-lg border-2 transition-all text-left',
                        customization.avatar === avatar.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      )}
                    >
                      <div className="text-2xl mb-2">{avatar.emoji}</div>
                      <div className="font-medium text-sm">{avatar.name}</div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Communication Style */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Communication Style
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {COMMUNICATION_STYLES.map(style => (
                    <label key={style.id} className="flex items-start space-x-3 cursor-pointer group">
                      <input
                        type="radio"
                        name="communicationStyle"
                        value={style.id}
                        checked={customization.communicationStyle === style.id}
                        onChange={(e) => setCustomization(prev => ({
                          ...prev,
                          communicationStyle: e.target.value as AgentCustomization['communicationStyle']
                        }))}
                        className="mt-1 text-primary-600"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{style.icon}</span>
                          <span className="font-medium text-gray-900">{style.name}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{style.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Support Intensity */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="w-5 h-5 mr-2" />
                  Support Intensity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {SUPPORT_INTENSITY.map(level => (
                    <label key={level.id} className="flex items-start space-x-3 cursor-pointer">
                      <input
                        type="radio"
                        name="supportIntensity"
                        value={level.id}
                        checked={customization.supportIntensity === level.id}
                        onChange={(e) => setCustomization(prev => ({
                          ...prev,
                          supportIntensity: e.target.value as AgentCustomization['supportIntensity']
                        }))}
                        className="mt-1 text-primary-600"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{level.icon}</span>
                          <span className="font-medium text-gray-900">{level.name}</span>
                        </div>
                        <p className="text-sm text-gray-600 mt-1">{level.description}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Learning Goals */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Smile className="w-5 h-5 mr-2" />
                  Your Learning Goals
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 gap-2">
                  {LEARNING_GOALS.map(goal => (
                    <label key={goal.id} className="flex items-center space-x-3 cursor-pointer p-2 rounded-lg hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={customization.learningGoals.includes(goal.id)}
                        onChange={() => toggleLearningGoal(goal.id)}
                        className="text-primary-600"
                      />
                      <span className="text-sm text-gray-900">{goal.name}</span>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Save Button */}
            <Button 
              onClick={handleSave}
              size="lg"
              width="full"
              className="font-semibold"
            >
              Save Customization & Continue
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}