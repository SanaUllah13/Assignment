'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Play, Star, Users, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { AuthModal } from '@/components/auth/auth-modal'
import { useAuthStore } from '@/lib/store'

export function HeroSection() {
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup')
  const { isAuthenticated } = useAuthStore()

  const handleTryDashboard = () => {
    if (isAuthenticated) {
      window.location.href = '/dashboard'
    } else {
      setAuthMode('signup')
      setAuthModalOpen(true)
    }
  }

  return (
    <>
      <section className="relative overflow-hidden py-20 sm:py-32">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8 flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <span className="ml-1 font-medium text-foreground">500+ Reviews</span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span className="font-medium text-foreground">10,000+</span>
                <span>students</span>
              </div>
            </div>

            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Write Assignments{' '}
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Faster
              </span>{' '}
              —{' '}
              <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                Learn Better
              </span>
            </h1>

            <p className="mb-10 text-xl leading-8 text-muted-foreground sm:text-2xl sm:leading-9">
              From topic to polished draft with references. Edit in a powerful writer&apos;s workspace
              and export to PDF or DOCX.{' '}
              <span className="font-semibold text-foreground">Review, cite, and make it yours.</span>
            </p>

            <div className="mb-16 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Button
                onClick={handleTryDashboard}
                size="lg"
                className="h-12 px-8 text-base font-semibold"
              >
                <Zap className="mr-2 h-5 w-5" />
                Try Dashboard (Demo)
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                asChild
                className="h-12 px-8 text-base font-semibold"
              >
                <Link href="/pricing">
                  <Play className="mr-2 h-4 w-4" />
                  See Pricing
                </Link>
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 blur-3xl" />
              <div className="relative rounded-2xl border bg-background/50 p-2 shadow-2xl backdrop-blur-sm">
                <div className="aspect-video rounded-xl bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50">
                  <div className="flex h-full items-center justify-center">
                    <div className="text-center">
                      <div className="mb-4 text-6xl">✍️</div>
                      <p className="text-lg font-medium text-muted-foreground">
                        AI-Powered Writing Interface
                      </p>
                      <p className="text-sm text-muted-foreground">
                        Research • Draft • Cite • Export
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Container>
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
