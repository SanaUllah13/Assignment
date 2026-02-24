import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

export interface Step {
  id: string
  name: string
  description: string
  status: 'complete' | 'current' | 'upcoming'
}

interface StepperProps {
  steps: Step[]
  currentStep: number
  className?: string
}

export function Stepper({ steps, currentStep, className }: StepperProps) {
  return (
    <div className={cn('w-full', className)}>
      <ol className="flex items-center w-full text-sm font-medium text-center text-muted-foreground">
        {steps.map((step, index) => {
          const isCurrent = index === currentStep
          const isComplete = index < currentStep
          const isLast = index === steps.length - 1
          
          return (
            <li key={step.id} className={cn(
              'flex items-center',
              !isLast && 'w-full',
              isCurrent && 'text-primary',
              isComplete && 'text-green-600'
            )}>
              <div className="flex items-center">
                <div className={cn(
                  'flex items-center justify-center w-8 h-8 rounded-full border-2 shrink-0',
                  isComplete && 'bg-green-600 border-green-600 text-white',
                  isCurrent && 'border-primary text-primary bg-primary/10',
                  !isComplete && !isCurrent && 'border-muted-foreground/30'
                )}>
                  {isComplete ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>
                <div className="ml-3 text-left">
                  <div className={cn(
                    'font-medium',
                    isCurrent && 'text-primary',
                    isComplete && 'text-green-600'
                  )}>
                    {step.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {step.description}
                  </div>
                </div>
              </div>
              
              {!isLast && (
                <div className={cn(
                  'flex-1 mx-6 h-0.5 bg-border',
                  isComplete && 'bg-green-600'
                )} />
              )}
            </li>
          )
        })}
      </ol>
    </div>
  )
}
