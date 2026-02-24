'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Zap, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { AuthModal } from '@/components/auth/auth-modal'
import { useAuthStore } from '@/lib/store'

const benefits = [
  'Start writing in under 60 seconds',
  'No credit card required for demo',
  'Access to all core features',
  'Professional export formats',
  'Academic integrity guidance'
]

export function CTASection() {
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup')
  const { isAuthenticated } = useAuthStore()

  const handleGetStarted = () => {
    if (isAuthenticated) {
      window.location.href = '/dashboard'
    } else {
      setAuthMode('signup')
      setAuthModalOpen(true)
    }
  }

  return (
    <>
      <section className="relative py-20 sm:py-32 overflow-hidden">
        <Container>
          <div className="relative mx-auto max-w-4xl text-center">
            {/* Background gradient */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-3xl" />
            
            <h2 className="mb-6 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl lg:text-6xl">
              Ready to transform your 
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {' '}writing process?
              </span>
            </h2>
            
            <p className="mb-10 text-xl leading-8 text-muted-foreground sm:text-2xl sm:leading-9">
              Join thousands of students who have improved their grades and 
              learned to love academic writing with Assignly.
            </p>

            {/* Benefits List */}
            <div className="mb-10 flex flex-wrap justify-center gap-4">
              {benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="h-14 px-8 text-base font-semibold"
              >
                <Zap className="mr-2 h-5 w-5" />
                Get Started Free
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="h-14 px-8 text-base font-semibold"
              >
                <Link href="/pricing">
                  View Pricing Plans
                </Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <span>🔒</span>
                <span>Your data is secure and private</span>
              </div>
              <div className="hidden sm:block h-4 w-px bg-border" />
              <div className="flex items-center gap-2">
                <span>⚡</span>
                <span>Setup takes less than 2 minutes</span>
              </div>
              <div className="hidden sm:block h-4 w-px bg-border" />
              <div className="flex items-center gap-2">
                <span>🎓</span>
                <span>Trusted by 500+ universities</span>
              </div>
            </div>
          </div>
        </Container>

        {/* Background Elements */}
        <div className="absolute inset-x-0 -bottom-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-bottom-80" aria-hidden="true">
          <div
            className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 bg-gradient-to-tr from-blue-400 to-purple-600 opacity-20 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
            style={{
              clipPath:
                'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
            }}
          />
        </div>
      </section>

      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  )
}
