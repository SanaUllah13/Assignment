'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Stepper, Step } from '@/components/ui/stepper'
import { TopicGuidanceStep } from '@/components/assignment/topic-guidance-step'
import { OutlinePreviewStep } from '@/components/assignment/outline-preview-step'
import { DraftPreviewStep } from '@/components/assignment/draft-preview-step'
import { EditorExportStep } from '@/components/assignment/editor-export-step'
import { useAssignmentStore } from '@/lib/store'
import { ArrowLeft, ArrowRight, Save } from 'lucide-react'

const steps: Step[] = [
  {
    id: 'topic',
    name: 'Topic & Guidance',
    description: 'Set requirements and preferences',
    status: 'current'
  },
  {
    id: 'outline',
    name: 'Outline Preview',
    description: 'Review and edit structure',
    status: 'upcoming'
  },
  {
    id: 'draft',
    name: 'Draft Preview',
    description: 'AI-generated content',
    status: 'upcoming'
  },
  {
    id: 'editor',
    name: 'Editor & Export',
    description: 'Final editing and export',
    status: 'upcoming'
  }
]

export default function NewAssignmentPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    topic: '',
    level: 'undergrad' as 'high-school' | 'undergrad' | 'graduate',
    length: 1000,
    style: 'APA' as 'APA' | 'MLA' | 'Chicago',
    tone: 'neutral' as 'professor-like' | 'neutral' | 'accessible',
    keyPoints: '',
    outline: [] as string[],
    draft: '',
    references: [] as any[]
  })
  
  const { addAssignment, setCurrentAssignment } = useAssignmentStore()
  const router = useRouter()

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSaveDraft = () => {
    const assignment = {
      id: 'assignment-' + Date.now(),
      title: formData.topic || 'Untitled Assignment',
      content: formData.draft,
      level: formData.level,
      length: formData.length,
      style: formData.style,
      tone: formData.tone,
      keyPoints: formData.keyPoints,
      references: formData.references,
      createdAt: new Date(),
      updatedAt: new Date(),
      wordCount: formData.draft.split(' ').length,
      status: 'draft' as const
    }
    
    addAssignment(assignment)
    setCurrentAssignment(assignment)
  }

  const handleFinish = () => {
    handleSaveDraft()
    router.push('/dashboard/history')
  }

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <TopicGuidanceStep 
            data={formData}
            onChange={setFormData}
          />
        )
      case 1:
        return (
          <OutlinePreviewStep 
            data={formData}
            onChange={setFormData}
          />
        )
      case 2:
        return (
          <DraftPreviewStep 
            data={formData}
            onChange={setFormData}
          />
        )
      case 3:
        return (
          <EditorExportStep 
            data={formData}
            onChange={setFormData}
          />
        )
      default:
        return null
    }
  }

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return formData.topic.trim().length > 0
      case 1:
        return formData.outline.length > 0
      case 2:
        return formData.draft.trim().length > 0
      default:
        return true
    }
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create New Assignment</h1>
        <p className="text-muted-foreground">
          Follow the steps to create your assignment with AI assistance
        </p>
      </div>

      {/* Stepper */}
      <Card>
        <CardContent className="p-6">
          <Stepper steps={steps} currentStep={currentStep} />
        </CardContent>
      </Card>

      {/* Step Content */}
      <div className="min-h-[600px]">
        {renderStep()}
      </div>

      {/* Navigation */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <Button 
              variant="outline" 
              onClick={handleBack}
              disabled={currentStep === 0}
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>

            <div className="flex items-center space-x-2">
              <Button 
                variant="ghost" 
                onClick={handleSaveDraft}
                disabled={!formData.topic}
              >
                <Save className="mr-2 h-4 w-4" />
                Save Draft
              </Button>
              
              {currentStep === steps.length - 1 ? (
                <Button onClick={handleFinish} disabled={!canProceed()}>
                  Finish Assignment
                </Button>
              ) : (
                <Button onClick={handleNext} disabled={!canProceed()}>
                  Next
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
