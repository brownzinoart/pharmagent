import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { Agent, AgentCustomization, ProjectTemplate, ChatMessage, DocumentDeliverable, DemoState } from '@/lib/types'

interface DemoStore extends DemoState {
  // Actions
  setCurrentStep: (step: number) => void;
  selectAgent: (agent: Agent) => void;
  updateCustomization: (customization: AgentCustomization) => void;
  selectTemplate: (template: ProjectTemplate) => void;
  addMessage: (message: ChatMessage) => void;
  setCompletedDocument: (document: DocumentDeliverable) => void;
  resetDemo: () => void;
  
  // Computed values
  canProceedToNext: () => boolean;
  getCurrentStepName: () => string;
}

const DEMO_STEPS = [
  'agents',      // 0: Agent selection
  'customize',   // 1: Agent customization
  'sow',         // 2: SOW template selection
  'chat',        // 3: Chat interaction
  'complete'     // 4: Completion
] as const;

const initialState: DemoState = {
  currentStep: 0,
  selectedAgent: undefined,
  customization: undefined,
  selectedTemplate: undefined,
  messages: [],
  completedDocument: undefined,
};

export const useDemoStore = create<DemoStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      setCurrentStep: (step: number) => {
        set({ currentStep: Math.max(0, Math.min(step, DEMO_STEPS.length - 1)) });
      },
      
      selectAgent: (agent: Agent) => {
        set({ 
          selectedAgent: agent,
          // Auto-advance to customization step
          currentStep: Math.max(get().currentStep, 1)
        });
      },
      
      updateCustomization: (customization: AgentCustomization) => {
        set({ 
          customization,
          // Auto-advance to SOW step if customization is complete
          currentStep: Math.max(get().currentStep, 2)
        });
      },
      
      selectTemplate: (template: ProjectTemplate) => {
        set({ 
          selectedTemplate: template,
          // Auto-advance to chat step
          currentStep: Math.max(get().currentStep, 3)
        });
      },
      
      addMessage: (message: ChatMessage) => {
        set(state => ({
          messages: [...state.messages, message]
        }));
      },
      
      setCompletedDocument: (document: DocumentDeliverable) => {
        set({ 
          completedDocument: document,
          // Auto-advance to completion step
          currentStep: Math.max(get().currentStep, 4)
        });
      },
      
      resetDemo: () => {
        set(initialState);
      },
      
      canProceedToNext: () => {
        const state = get();
        switch (state.currentStep) {
          case 0: return !!state.selectedAgent;
          case 1: return !!state.customization;
          case 2: return !!state.selectedTemplate;
          case 3: return state.messages.length > 0;
          case 4: return !!state.completedDocument;
          default: return false;
        }
      },
      
      getCurrentStepName: () => {
        const state = get();
        return DEMO_STEPS[state.currentStep] || 'unknown';
      }
    }),
    {
      name: 'pharmaflow-demo',
      version: 1,
      storage: createJSONStorage(() => {
        // Check if we're on the client side
        if (typeof window !== 'undefined') {
          return localStorage;
        }
        // Return a no-op storage for SSR
        return {
          getItem: () => null,
          setItem: () => {},
          removeItem: () => {},
        };
      }),
    }
  )
);

// Selector hooks for common use cases
export const useSelectedAgent = () => useDemoStore(state => state.selectedAgent);
export const useCurrentStep = () => useDemoStore(state => state.currentStep);
export const useCanProceed = () => useDemoStore(state => state.canProceedToNext());
export const useDemoMessages = () => useDemoStore(state => state.messages);