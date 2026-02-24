/* eslint-disable @typescript-eslint/no-explicit-any */
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'

interface TopicGuidanceStepProps {
  data: any
  onChange: (data: any) => void
}

export function TopicGuidanceStep({ data, onChange }: TopicGuidanceStepProps) {
  const handleChange = (field: string, value: any) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {/* Main Form */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Assignment Details</CardTitle>
            <CardDescription>
              Provide the basic information about your assignment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="topic">Topic *</Label>
              <Input
                id="topic"
                placeholder="e.g., The impact of social media on mental health"
                value={data.topic}
                onChange={(e) => handleChange('topic', e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Be specific about what you want to write about
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="level">Academic Level</Label>
                <Select value={data.level} onValueChange={(value) => handleChange('level', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="high-school">High School</SelectItem>
                    <SelectItem value="undergrad">Undergraduate</SelectItem>
                    <SelectItem value="graduate">Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="length">Target Length</Label>
                <Select
                  value={data.length.toString()}
                  onValueChange={(value) => handleChange('length', parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select length" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="500">500 words</SelectItem>
                    <SelectItem value="1000">1,000 words</SelectItem>
                    <SelectItem value="1500">1,500 words</SelectItem>
                    <SelectItem value="2000">2,000 words</SelectItem>
                    <SelectItem value="3000">3,000 words</SelectItem>
                    <SelectItem value="5000">5,000 words</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="style">Citation Style</Label>
                <Select value={data.style} onValueChange={(value) => handleChange('style', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select style" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="APA">APA</SelectItem>
                    <SelectItem value="MLA">MLA</SelectItem>
                    <SelectItem value="Chicago">Chicago</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tone">Writing Tone</Label>
                <Select value={data.tone} onValueChange={(value) => handleChange('tone', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select tone" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="professor-like">Professor-like</SelectItem>
                    <SelectItem value="neutral">Neutral</SelectItem>
                    <SelectItem value="accessible">Accessible</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="keyPoints">Key Points to Cover</Label>
              <Textarea
                id="keyPoints"
                placeholder="e.g., Impact on teenagers, comparison studies, policy recommendations..."
                value={data.keyPoints}
                onChange={(e) => handleChange('keyPoints', e.target.value)}
                rows={4}
              />
              <p className="text-xs text-muted-foreground">
                Optional: Specific points or arguments you want to include
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* AI Persona Settings */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>AI Assistant Persona</CardTitle>
            <CardDescription>
              Configure how the AI will approach your assignment
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-muted/50 rounded-lg">
              <h4 className="font-medium mb-2">Prof. Aurora Chen</h4>
              <p className="text-sm text-muted-foreground mb-3">
                Your AI writing assistant will act as an experienced research professor
              </p>
              <Textarea
                placeholder="You are Prof. Aurora Chen, a patient, detail-oriented research professor. Goals: 1) Draft clear, human-like academic prose aligned to the user's topic and level..."
                rows={8}
                className="text-xs"
                defaultValue={`You are Prof. Aurora Chen, a patient, detail-oriented research professor. Goals:
1) Draft clear, human-like academic prose aligned to the user's topic and level.
2) Use varied sentence lengths and concrete evidence.
3) Insert inline citations (Author, Year) whenever you reference a claim.
4) Provide a reference list (${data.style}—per user setting).
5) If evidence is uncertain, say so and suggest checks or sources to verify.

Constraints:
- No made-up citations.
- Avoid boilerplate filler.
- Encourage the student to add their own insights.`}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">Professor-like</Badge>
              <Badge variant="secondary">Research-focused</Badge>
              <Badge variant="secondary">Ethical</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Estimated Credits</CardTitle>
            <CardDescription>
              Approximate credit usage for this assignment
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Research assistance</span>
                <span>~50 credits</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Draft generation ({data.length} words)</span>
                <span>~{Math.ceil(data.length / 10)} credits</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Citation formatting</span>
                <span>~10 credits</span>
              </div>
              <div className="border-t pt-2 flex justify-between font-medium">
                <span>Total estimate</span>
                <span>~{60 + Math.ceil(data.length / 10)} credits</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
