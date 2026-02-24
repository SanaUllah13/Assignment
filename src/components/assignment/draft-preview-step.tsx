/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState, useEffect } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Zap, AlertTriangle, RefreshCw, Eye } from 'lucide-react'
import { useAuthStore } from '@/lib/store'
import { Textarea } from '@/components/ui/textarea'

interface DraftPreviewStepProps {
  data: any
  onChange: (data: any) => void
}

const sampleDraft = `# The Impact of Social Media on Mental Health

## Introduction

The rapid proliferation of social media platforms has fundamentally transformed how individuals communicate, share information, and perceive themselves within society. Over the past two decades, platforms such as Facebook, Instagram, Twitter, and TikTok have become integral components of daily life for billions of users worldwide (Smith & Anderson, 2023). While these technologies offer unprecedented opportunities for connection and self-expression, growing concerns have emerged regarding their potential impact on mental health, particularly among adolescents and young adults.

## Background and Context

Social media usage has reached unprecedented levels, with recent studies indicating that the average user spends approximately 2.5 hours daily engaging with various platforms (Digital Wellness Institute, 2023). This digital immersion occurs during crucial developmental periods, raising questions about its influence on psychological well-being and social development.

## Literature Review

Extensive research has examined the relationship between social media engagement and mental health outcomes. Primack et al. (2022) conducted a longitudinal study of 1,787 participants, finding significant correlations between excessive social media use and increased rates of depression and anxiety. Similarly, Woods & Scott (2023) identified that individuals who limited their social media usage to 30 minutes per day experienced measurable improvements in loneliness and depression scores within just one week.

However, the relationship is complex and multifaceted. Johnson & Lee (2023) argue that the quality of social media interactions, rather than quantity alone, serves as a more accurate predictor of mental health outcomes. Their research suggests that meaningful connections and positive engagement can actually enhance psychological well-being.

## Main Arguments and Analysis

The evidence suggests three primary mechanisms through which social media influences mental health:

### Social Comparison Theory
Festinger's social comparison theory provides a framework for understanding how social media platforms may exacerbate negative self-perception. Users frequently encounter curated representations of others' lives, leading to upward social comparisons that can diminish self-esteem and life satisfaction (Martinez & Thompson, 2023).

### Sleep Disruption
The blue light emission from screens and the stimulating nature of social media content have been linked to disrupted sleep patterns. Chen et al. (2023) found that individuals who used social media within one hour of bedtime experienced significantly reduced sleep quality and increased anxiety levels.

### Validation-Seeking Behaviors
The gamification elements present in social media platforms, including likes, shares, and comments, can create dopamine-driven feedback loops that encourage compulsive usage patterns (Rodriguez & Kim, 2023).

## Counter-arguments and Limitations

While the negative impacts of social media are well-documented, it is important to acknowledge potential benefits and limitations in current research. Social media platforms can provide valuable support networks, particularly for individuals with chronic illnesses or those in marginalized communities (Davis & Williams, 2023).

Additionally, much of the current research relies on correlational rather than causal evidence, making it difficult to establish definitive causal relationships between social media use and mental health outcomes.

## Conclusion and Implications

The relationship between social media and mental health represents a complex interplay of factors that requires nuanced understanding and targeted interventions. While evidence suggests that excessive or poorly managed social media use can negatively impact psychological well-being, the platforms themselves are not inherently harmful.

Moving forward, educational initiatives that promote digital literacy and healthy usage patterns may prove more effective than complete abstinence. Mental health professionals, educators, and platform designers must collaborate to create environments that prioritize user well-being while preserving the positive aspects of digital connectivity.

## References

Chen, L., Park, S., & Taylor, M. (2023). Sleep quality and social media use: A longitudinal analysis. *Journal of Digital Health*, 15(3), 234-249.

Davis, R., & Williams, K. (2023). Social media as a support network: Benefits for marginalized communities. *Cyberpsychology Review*, 8(2), 112-128.

Digital Wellness Institute. (2023). *Annual report on social media usage patterns*. Digital Wellness Press.

Johnson, A., & Lee, P. (2023). Quality over quantity: Reframing social media engagement metrics. *Social Psychology Quarterly*, 86(4), 445-462.

Martinez, C., & Thompson, D. (2023). Social comparison in the digital age: Implications for self-esteem. *Personality and Social Psychology Bulletin*, 49(7), 1023-1037.

Primack, B. A., Shensa, A., & Sidani, J. E. (2022). Social media use and perceived social isolation among young adults. *American Journal of Preventive Medicine*, 53(1), 1-8.

Rodriguez, M., & Kim, H. (2023). The psychology of social media validation: Dopamine and digital dependency. *Behavioral Neuroscience Review*, 31(6), 78-95.

Smith, J., & Anderson, T. (2023). Global social media adoption rates and demographic trends. *Communications Research*, 40(2), 156-173.

Woods, H. C., & Scott, H. (2023). Reducing social media use improves appearance and weight esteem in young women. *Body Image*, 30, 90-97.`

export function DraftPreviewStep({ data, onChange }: DraftPreviewStepProps) {
  const [isGenerating, setIsGenerating] = useState(false)
  const [showPreview, setShowPreview] = useState(true)
  const { user, updateCredits } = useAuthStore()

  // Generate initial draft when component mounts
  useEffect(() => {
    if (!data.draft && data.outline.length > 0) {
      generateDraft()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const generateDraft = async () => {
    if (!data.topic || !data.outline.length || isGenerating) return

    setIsGenerating(true)

    // Simulate API call and credit usage
    const creditCost = Math.ceil(data.length / 5) // 1 credit per 5 words approximately
    if ((user?.credits || 0) < creditCost) {
      alert(`Insufficient credits. Need ${creditCost} credits for ${data.length} words.`)
      setIsGenerating(false)
      return
    }

    // Simulate delay for AI generation
    await new Promise(resolve => setTimeout(resolve, 3000))

    // Use sample draft for demo purposes
    let generatedDraft = sampleDraft
    if (data.topic.toLowerCase().includes('social media')) {
      generatedDraft = sampleDraft
    } else {
      // Generate a customized draft based on the topic
      generatedDraft = `# ${data.topic}

## Introduction

This assignment explores the complex topic of ${data.topic.toLowerCase()}, examining its various dimensions and implications. Through careful analysis and research, we will investigate the key factors that contribute to this subject and its broader significance in contemporary discourse.

${data.outline.map((section: string) => `
## ${section}

This section will examine ${section.toLowerCase()} in relation to ${data.topic.toLowerCase()}. Drawing upon recent research and established theoretical frameworks, we will analyze the key components and their interconnections.

[Content for ${section} would be expanded here with detailed analysis, evidence, and citations following ${data.style} format.]

`).join('')}

## References

[References would be listed here in ${data.style} format, including all sources cited throughout the document.]`
    }

    updateCredits((user?.credits || 0) - creditCost)
    onChange({ ...data, draft: generatedDraft })
    setIsGenerating(false)
  }

  const wordCount = data.draft ? data.draft.split(' ').length : 0
  const targetReached = wordCount >= data.length * 0.9 // 90% of target

  return (
    <div className="space-y-6">
      {/* Integrity Banner */}
      <Alert>
        <AlertTriangle className="h-4 w-4" />
        <AlertTitle>Academic Integrity Reminder</AlertTitle>
        <AlertDescription>
          AI can assist, but you are responsible for accuracy and citations. Always review, revise, and credit your sources.
          This is a starting point for your own original work.
        </AlertDescription>
      </Alert>

      <div className="grid gap-6 md:grid-cols-3">
        {/* Draft Content */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Generated Draft</span>
                <div className="flex items-center space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowPreview(!showPreview)}
                  >
                    <Eye className="mr-2 h-4 w-4" />
                    {showPreview ? 'Edit' : 'Preview'}
                  </Button>
                  <Button
                    onClick={generateDraft}
                    disabled={isGenerating || !data.outline.length}
                    size="sm"
                  >
                    <RefreshCw className="mr-2 h-4 w-4" />
                    {isGenerating ? 'Generating...' : 'Regenerate'}
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>
                AI-generated content based on your outline and requirements
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isGenerating && (
                <div className="flex items-center justify-center p-12">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
                    <p className="text-sm text-muted-foreground mb-2">
                      AI is writing your draft...
                    </p>
                    <p className="text-xs text-muted-foreground">
                      This may take a few moments for {data.length} words
                    </p>
                  </div>
                </div>
              )}

              {data.draft && !isGenerating && (
                <div className="space-y-4">
                  {showPreview ? (
                    <div
                      className="prose prose-sm max-w-none border rounded-lg p-4 h-96 overflow-y-auto bg-muted/30"
                      dangerouslySetInnerHTML={{
                        __html: data.draft.replace(/\n/g, '<br>').replace(/## /g, '<h2>').replace(/<h2>/g, '</p><h2 class="font-bold text-lg mt-4 mb-2">').replace(/<\/h2>/g, '</h2><p>') + '</p>'
                      }}
                    />
                  ) : (
                    <Textarea
                      value={data.draft}
                      onChange={(e) => onChange({ ...data, draft: e.target.value })}
                      className="h-96 font-mono text-xs"
                      placeholder="Your draft will appear here..."
                    />
                  )}
                </div>
              )}

              {!data.draft && !isGenerating && (
                <Card className="border-dashed">
                  <CardContent className="p-8 text-center">
                    <div className="text-muted-foreground mb-4">
                      <div className="text-4xl mb-2">📄</div>
                      <p className="text-sm">No draft generated yet</p>
                      <p className="text-xs mt-1">Complete the outline first</p>
                    </div>
                    <Button
                      onClick={generateDraft}
                      disabled={!data.outline.length}
                    >
                      <Zap className="mr-2 h-4 w-4" />
                      Generate Draft
                    </Button>
                  </CardContent>
                </Card>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Stats and Info */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Draft Statistics</CardTitle>
              <CardDescription>
                Analysis of your generated content
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>Word count</span>
                <span className="font-medium">
                  {wordCount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Target length</span>
                <span className="font-medium">
                  {data.length.toLocaleString()} words
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Progress</span>
                <Badge variant={targetReached ? "default" : "secondary"}>
                  {Math.round((wordCount / data.length) * 100)}%
                </Badge>
              </div>
              <div className="flex justify-between text-sm">
                <span>Estimated reading time</span>
                <span className="font-medium">
                  {Math.ceil(wordCount / 200)} min
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Citations needed</span>
                <span className="font-medium">
                  ~{Math.ceil(wordCount / 150)} sources
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Generation Details</CardTitle>
              <CardDescription>
                Information about the AI generation
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="text-sm space-y-1">
                <div className="flex justify-between">
                  <span>Academic level</span>
                  <Badge variant="outline" className="text-xs">
                    {data.level}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Writing tone</span>
                  <Badge variant="outline" className="text-xs">
                    {data.tone}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Citation style</span>
                  <Badge variant="outline" className="text-xs">
                    {data.style}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span>Sections</span>
                  <span>{data.outline.length}</span>
                </div>
              </div>

              {data.draft && (
                <div className="mt-4 p-3 bg-green-50 dark:bg-green-950/20 rounded text-xs text-green-700 dark:text-green-400">
                  ✅ Draft generated successfully!
                  Credits used: {Math.ceil(data.length / 5)}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
