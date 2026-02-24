import { Search, PenTool, Shield, BookOpen, FileText, Target } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const features = [
  {
    icon: Search,
    title: 'Research with References',
    description: 'AI-powered research finds credible sources and generates proper citations in APA, MLA, or Chicago format.',
    benefits: ['Credible source discovery', 'Auto-generated citations', 'Multiple citation formats', 'Fact verification']
  },
  {
    icon: PenTool,
    title: 'Rich Text Editor + Word Count',
    description: 'Professional writing interface with real-time word count, formatting tools, and collaboration features.',
    benefits: ['Real-time word count', 'Professional formatting', 'Export to PDF/DOCX', 'Version history']
  },
  {
    icon: Shield,
    title: 'Originality Coach',
    description: 'Ethical writing guidance that helps you develop authentic voice and proper attribution—no AI bypass tricks.',
    benefits: ['Writing style analysis', 'Citation suggestions', 'Originality guidance', 'Academic integrity']
  }
]

const additionalFeatures = [
  {
    icon: BookOpen,
    title: 'Multiple Academic Levels',
    description: 'Tailored for high school, undergraduate, and graduate writing requirements.'
  },
  {
    icon: FileText,
    title: 'Template Library',
    description: 'Pre-built templates for essays, research papers, lab reports, and more.'
  },
  {
    icon: Target,
    title: 'Assignment Tracking',
    description: 'Keep track of deadlines, progress, and revision history for all your projects.'
  }
]

export function FeaturesSection() {
  return (
    <section id="features" className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Everything you need to write
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}better assignments
            </span>
          </h2>
          <p className="mb-16 text-lg text-muted-foreground sm:text-xl">
            From research to final draft, Assignly provides the tools and guidance you need 
            to produce academic work you can be proud of.
          </p>
        </div>

        {/* Main Features */}
        <div className="mb-16 grid gap-8 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="relative overflow-hidden">
              <CardHeader>
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {feature.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center text-sm text-muted-foreground">
                      <div className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Features */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {additionalFeatures.map((feature) => (
            <div key={feature.title} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <feature.icon className="h-5 w-5 text-muted-foreground" />
              </div>
              <div>
                <h3 className="mb-1 font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
