import { Star, GraduationCap } from 'lucide-react'
import { Container } from '@/components/ui/container'
import { Card, CardContent } from '@/components/ui/card'

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'Psychology Major, UC Berkeley',
    avatar: '👩‍🎓',
    rating: 5,
    content: 'Assignly transformed my research process. The AI helped me find sources I never would have discovered, and the citation formatting saved me hours. My grades improved dramatically.',
    highlight: 'grades improved dramatically'
  },
  {
    name: 'Marcus Johnson',
    role: 'Graduate Student, MIT',
    avatar: '👨‍🎓',
    rating: 5,
    content: 'The Originality Coach is brilliant. It helped me develop my own writing voice while ensuring I cited everything properly. No more academic integrity worries.',
    highlight: 'develop my own writing voice'
  },
  {
    name: 'Elena Rodriguez',
    role: 'High School Senior, Austin TX',
    avatar: '👩‍💻',
    rating: 5,
    content: 'I went from struggling with essays to actually enjoying the writing process. The step-by-step guidance made everything so much clearer. Got into my dream college!',
    highlight: 'enjoying the writing process'
  },
  {
    name: 'David Park',
    role: 'English Literature, Oxford',
    avatar: '👨‍📚',
    rating: 5,
    content: 'The research capabilities are incredible. Assignly finds primary sources and helps connect ideas I wouldn\'t have thought of. My professors noticed the improvement immediately.',
    highlight: 'professors noticed the improvement'
  },
  {
    name: 'Amira Hassan',
    role: 'Pre-Med, Johns Hopkins',
    avatar: '👩‍⚕️',
    rating: 5,
    content: 'Between labs and coursework, I had no time for lengthy research. Assignly streamlined everything while maintaining academic standards. It\'s like having a research assistant.',
    highlight: 'like having a research assistant'
  },
  {
    name: 'Jake Thompson',
    role: 'Business Major, Wharton',
    avatar: '👨‍💼',
    rating: 5,
    content: 'The export features are perfect for presentations and reports. Clean formatting, proper citations, and it works with all the tools we use. Highly recommend for any major.',
    highlight: 'perfect for presentations and reports'
  }
]

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-32">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <div className="mb-4 flex items-center justify-center gap-2">
            <GraduationCap className="h-6 w-6 text-blue-600" />
            <span className="text-sm font-semibold text-blue-600 uppercase tracking-wide">
              Student Success Stories
            </span>
          </div>
          
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Trusted by
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}10,000+ students
            </span>
          </h2>
          
          <p className="mb-16 text-lg text-muted-foreground sm:text-xl">
            See how Assignly has helped students at top universities improve their writing 
            and achieve academic success.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="relative">
              <CardContent className="p-6">
                {/* Rating */}
                <div className="mb-4 flex">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Content */}
                <blockquote className="mb-6 text-sm leading-relaxed text-muted-foreground">
                  "{testimonial.content}"
                </blockquote>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{testimonial.avatar}</div>
                  <div>
                    <div className="font-semibold text-sm">{testimonial.name}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>

                {/* Highlight badge */}
                <div className="absolute -top-2 -right-2">
                  <div className="rounded-full bg-blue-600 px-2 py-1 text-[10px] font-semibold text-white">
                    ⭐ TOP
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 gap-8 md:grid-cols-4">
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-blue-600">98%</div>
            <div className="text-sm text-muted-foreground">Grade Improvement</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-purple-600">10k+</div>
            <div className="text-sm text-muted-foreground">Happy Students</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-pink-600">500+</div>
            <div className="text-sm text-muted-foreground">Universities</div>
          </div>
          <div className="text-center">
            <div className="mb-2 text-3xl font-bold text-orange-600">4.9★</div>
            <div className="text-sm text-muted-foreground">Average Rating</div>
          </div>
        </div>
      </Container>
    </section>
  )
}
