/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

import { Plus, GripVertical, X, Zap } from 'lucide-react'
import { useAuthStore } from '@/lib/store'

interface OutlinePreviewStepProps {
  data: any
  onChange: (data: any) => void
}

export function OutlinePreviewStep({ data, onChange }: OutlinePreviewStepProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [newItem, setNewItem] = useState('')
  const { user, updateCredits } = useAuthStore()

  // Generate initial outline when component mounts
  useEffect(() => {
    if (data.outline.length === 0 && data.topic) {
      generateOutline()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const generateOutline = async () => {
    if (!data.topic || isGenerating) return

    setIsGenerating(true)

    // Simulate API call and credit usage
    const creditCost = 30
    if ((user?.credits || 0) < creditCost) {
      alert('Insufficient credits')
      setIsGenerating(false)
      return
    }

    // Mock outline generation based on topic
    const outlineItems = [
      'Introduction',
      `Background and Context of ${data.topic}`,
      'Literature Review',
      'Main Arguments and Analysis',
      data.keyPoints ? `Key Points: ${data.keyPoints.split(',')[0]?.trim()}` : 'Supporting Evidence',
      'Counter-arguments and Limitations',
      'Conclusion and Implications',
      'References'
    ]

    // Simulate delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    updateCredits((user?.credits || 0) - creditCost)
    onChange({ ...data, outline: outlineItems })
    setIsGenerating(false)
  }

  const addItem = () => {
    if (newItem.trim()) {
      onChange({ ...data, outline: [...data.outline, newItem.trim()] })
      setNewItem('')
    }
  }

  const removeItem = (index: number) => {
    const newOutline = data.outline.filter((_: any, i: number) => i !== index)
    onChange({ ...data, outline: newOutline })
  }

  const updateItem = (index: number, value: string) => {
    const newOutline = [...data.outline]
    newOutline[index] = value
    onChange({ ...data, outline: newOutline })
  }

  const moveItem = (index: number, direction: 'up' | 'down') => {
    if ((direction === 'up' && index === 0) || (direction === 'down' && index === data.outline.length - 1)) {
      return
    }

    const newOutline = [...data.outline]
    const targetIndex = direction === 'up' ? index - 1 : index + 1
      ;[newOutline[index], newOutline[targetIndex]] = [newOutline[targetIndex], newOutline[index]]
    onChange({ ...data, outline: newOutline })
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Outline Editor */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Assignment Outline</span>
              <Button
                onClick={generateOutline}
                disabled={isGenerating || !data.topic}
                size="sm"
              >
                <Zap className="mr-2 h-4 w-4" />
                {isGenerating ? 'Generating...' : 'Regenerate'}
              </Button>
            </CardTitle>
            <CardDescription>
              Review and customize your assignment structure
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isGenerating && (
              <div className="flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                  <p className="text-sm text-muted-foreground">
                    AI is creating your outline...
                  </p>
                </div>
              </div>
            )}

            {data.outline.map((item: string, index: number) => (
              <div key={index} className="flex items-center space-x-2 group">
                <GripVertical className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                <Badge variant="outline" className="min-w-[24px] h-6">
                  {index + 1}
                </Badge>
                <Input
                  value={item}
                  onChange={(e) => updateItem(index, e.target.value)}
                  className="flex-1"
                />
                <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => moveItem(index, 'up')}
                    disabled={index === 0}
                  >
                    ↑
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => moveItem(index, 'down')}
                    disabled={index === data.outline.length - 1}
                  >
                    ↓
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => removeItem(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}

            <div className="flex items-center space-x-2 pt-4 border-t">
              <Input
                placeholder="Add new section..."
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addItem()}
              />
              <Button onClick={addItem} size="sm">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Outline Preview */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Outline Preview</CardTitle>
            <CardDescription>
              How your assignment structure will look
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.outline.map((item: string, index: number) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="min-w-[2rem] text-sm font-mono text-muted-foreground">
                    {index + 1}.
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-medium">{item}</h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {index === 0 && 'Hook, background, thesis statement'}
                      {index === data.outline.length - 1 && 'Summary of main points and final thoughts'}
                      {index > 0 && index < data.outline.length - 1 && 'Supporting arguments and evidence'}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Structure Analysis</CardTitle>
            <CardDescription>
              Overview of your assignment structure
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm">
              <span>Total sections</span>
              <span className="font-medium">{data.outline.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Estimated words per section</span>
              <span className="font-medium">
                ~{Math.ceil(data.length / Math.max(data.outline.length, 1))} words
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span>Academic level</span>
              <Badge variant="secondary" className="text-xs">
                {data.level}
              </Badge>
            </div>
            <div className="flex justify-between text-sm">
              <span>Citation style</span>
              <Badge variant="secondary" className="text-xs">
                {data.style}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {!isGenerating && data.outline.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="p-8 text-center">
              <div className="text-muted-foreground mb-4">
                <div className="text-4xl mb-2">📝</div>
                <p className="text-sm">No outline generated yet</p>
              </div>
              <Button onClick={generateOutline} disabled={!data.topic}>
                <Zap className="mr-2 h-4 w-4" />
                Generate Outline
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
