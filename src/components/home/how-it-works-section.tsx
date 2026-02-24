import { ChevronRight, Lightbulb, Edit3, Download } from 'lucide-react'
import { Container } from '@/components/ui/container'

const steps = [
  {
    step: 1,
    icon: Lightbulb,
    title: 'Topic → Outline',
    description: 'Enter your assignment topic and requirements. Our AI creates a structured outline with key points and research suggestions.',
    details: ['Topic analysis', 'Outline generation', 'Research suggestions', 'Citation planning']
  },
  {
    step: 2,
    icon: Edit3,
    title: 'Draft → Edit',
    description: 'Generate initial draft with proper citations, then use our rich editor to refine, expand, and perfect your writing.',
    details: ['AI-assisted drafting', 'Citation integration', 'Rich text editing', 'Style suggestions']
  },
  {
    step: 3,
    icon: Download,
    title: 'Review → Export',
    description: 'Use Originality Coach to ensure academic integrity, then export your polished assignment as PDF or DOCX.',
    details: ['Originality checking', 'Final review', 'Format selection', 'Professional export']
  }
]

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50 dark:bg-slate-900/50">
      <Container>
        <div className="mx-auto max-w-3xl text-center mb-16">
          <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            How Assignly{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              works for you
            </span>
          </h2>
          <p className="text-lg text-muted-foreground sm:text-xl">
            From blank page to finished assignment in three simple steps.
            <br className="hidden sm:block" />
            Our AI guides you through the entire writing process.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Vertical connecting line - only show on large screens */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-border to-transparent transform -translate-x-0.5 hidden lg:block" />
          
          <div className="space-y-16 lg:space-y-20">
            {steps.map((step, index) => (
              <div key={step.step} className="relative">
                {/* Step connector dot */}
                <div className="absolute left-1/2 top-8 w-4 h-4 bg-white dark:bg-slate-900 border-4 border-primary rounded-full transform -translate-x-1/2 -translate-y-1/2 hidden lg:block z-10" />
                
                <div className={`grid lg:grid-cols-2 gap-8 lg:gap-12 items-center ${
                  index % 2 === 1 ? 'lg:text-right' : ''
                }`}>
                  {/* Content Side */}
                  <div className={`space-y-4 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                    <div className="flex items-center gap-3 lg:gap-4 justify-center lg:justify-start">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground text-lg font-bold shadow-lg">
                        {step.step}
                      </div>
                      <h3 className="text-2xl lg:text-3xl font-bold">{step.title}</h3>
                    </div>
                    
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {step.description}
                    </p>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                      {step.details.map((detail) => (
                        <div key={detail} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <ChevronRight className="h-4 w-4 text-primary flex-shrink-0" />
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Icon Side */}
                  <div className={`flex justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-xl" />
                      <div className="relative flex h-32 w-32 lg:h-40 lg:w-40 items-center justify-center rounded-full bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-blue-500/20 backdrop-blur-sm shadow-lg">
                        <step.icon className="h-16 w-16 lg:h-20 lg:w-20 text-blue-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-sm text-muted-foreground bg-white/50 dark:bg-slate-800/50 rounded-full px-8 py-4 border border-border/50">
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              No credit card required
            </span>
            <div className="hidden sm:block h-4 w-px bg-border" />
            <span className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              Start in under 60 seconds
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}
