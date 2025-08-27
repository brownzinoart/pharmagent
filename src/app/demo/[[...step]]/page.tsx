'use client'

import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useDemoStore } from '@/lib/store/demo-store'
import { AgentRoster } from '@/components/demo/AgentRoster'
import { AgentCustomizer } from '@/components/demo/AgentCustomizer'
import { Agent } from '@/lib/types'

export default function DemoPage() {
  const params = useParams()
  const router = useRouter()
  const step = (params.step as string[]) || []
  const currentStep = step[0] || 'agents'
  const [isHydrated, setIsHydrated] = useState(false)
  
  const { selectAgent, setCurrentStep } = useDemoStore()
  
  // Prevent hydration mismatch
  useEffect(() => {
    setIsHydrated(true)
  }, [])
  
  // Sync URL with store state
  useEffect(() => {
    if (!isHydrated) return
    
    const stepMap: Record<string, number> = {
      'agents': 0,
      'customize': 1, 
      'sow': 2,
      'chat': 3,
      'complete': 4
    };
    setCurrentStep(stepMap[currentStep] || 0);
  }, [currentStep, setCurrentStep, isHydrated]);

  const handleAgentSelect = (agent: Agent) => {
    selectAgent(agent);
    router.push('/demo/customize');
  };

  const renderStep = () => {
    switch (currentStep) {
      case 'agents':
      default:
        return <AgentRoster onAgentSelect={handleAgentSelect} />;
      
      case 'customize':
        return <AgentCustomizer />;
      
      case 'sow':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Setup</h2>
              <p className="text-gray-600">Coming next - choose your project template!</p>
            </div>
          </div>
        );
      
      case 'chat':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Agent Conversation</h2>
              <p className="text-gray-600">Coming next - chat with your agent!</p>
            </div>
          </div>
        );
      
      case 'complete':
        return (
          <div className="min-h-screen bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Demo Complete</h2>
              <p className="text-gray-600">Success! Your project is complete.</p>
            </div>
          </div>
        );
    }
  };

  // Show loading state during hydration to prevent mismatch
  if (!isHydrated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary-50 to-accent-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading PharmaFlow...</p>
        </div>
      </div>
    );
  }

  return renderStep();
}