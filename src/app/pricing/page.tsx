'use client'

import { useState } from 'react'
import { Check, X, Star, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { AuthModal } from '@/components/auth/auth-modal'
import { useAuthStore } from '@/lib/store'

interface PlanFeature {
  name: string
  included: boolean
}

interface Plan {
  name: string
  description: string
  price: number
  originalPrice?: number
  credits: number
  popular: boolean
  features: PlanFeature[]
}

const plans: { monthly: Plan[]; yearly: Plan[] } = {
  monthly: [
    {
      name: 'Starter',
      description: 'Perfect for trying out Assignly',
      price: 0,
      credits: 200,
      popular: false,
      features: [
        { name: '200 AI credits per month', included: true },
        { name: 'Basic templates', included: true },
        { name: 'APA, MLA, Chicago citations', included: true },
        { name: 'PDF & DOCX export', included: true },
        { name: 'Email support', included: true },
        { name: 'Originality Coach', included: false },
        { name: 'Advanced research tools', included: false },
        { name: 'Collaboration features', included: false },
        { name: 'Priority support', included: false },
      ]
    },
    {
      name: 'Pro',
      description: 'Best for serious students',
      price: 19,
      credits: 1000,
      popular: true,
      features: [
        { name: '1,000 AI credits per month', included: true },
        { name: 'All templates + custom ones', included: true },
        { name: 'APA, MLA, Chicago citations', included: true },
        { name: 'PDF & DOCX export', included: true },
        { name: 'Originality Coach', included: true },
        { name: 'Advanced research tools', included: true },
        { name: 'Version history', included: true },
        { name: 'Priority support', included: true },
        { name: 'Collaboration features', included: false },
      ]
    },
    {
      name: 'Team',
      description: 'For study groups and classes',
      price: 49,
      credits: 5000,
      popular: false,
      features: [
        { name: '5,000 AI credits per month', included: true },
        { name: 'All Pro features', included: true },
        { name: 'Team collaboration', included: true },
        { name: 'Shared templates', included: true },
        { name: 'Admin dashboard', included: true },
        { name: 'Bulk export', included: true },
        { name: 'Custom integrations', included: true },
        { name: 'Dedicated support', included: true },
        { name: 'Usage analytics', included: true },
      ]
    }
  ],
  yearly: [
    {
      name: 'Starter',
      description: 'Perfect for trying out Assignly',
      price: 0,
      credits: 200,
      popular: false,
      features: [
        { name: '200 AI credits per month', included: true },
        { name: 'Basic templates', included: true },
        { name: 'APA, MLA, Chicago citations', included: true },
        { name: 'PDF & DOCX export', included: true },
        { name: 'Email support', included: true },
        { name: 'Originality Coach', included: false },
        { name: 'Advanced research tools', included: false },
        { name: 'Collaboration features', included: false },
        { name: 'Priority support', included: false },
      ]
    },
    {
      name: 'Pro',
      description: 'Best for serious students',
      price: 15,
      originalPrice: 19,
      credits: 1000,
      popular: true,
      features: [
        { name: '1,000 AI credits per month', included: true },
        { name: 'All templates + custom ones', included: true },
        { name: 'APA, MLA, Chicago citations', included: true },
        { name: 'PDF & DOCX export', included: true },
        { name: 'Originality Coach', included: true },
        { name: 'Advanced research tools', included: true },
        { name: 'Version history', included: true },
        { name: 'Priority support', included: true },
        { name: 'Collaboration features', included: false },
      ]
    },
    {
      name: 'Team',
      description: 'For study groups and classes',
      price: 39,
      originalPrice: 49,
      credits: 5000,
      popular: false,
      features: [
        { name: '5,000 AI credits per month', included: true },
        { name: 'All Pro features', included: true },
        { name: 'Team collaboration', included: true },
        { name: 'Shared templates', included: true },
        { name: 'Admin dashboard', included: true },
        { name: 'Bulk export', included: true },
        { name: 'Custom integrations', included: true },
        { name: 'Dedicated support', included: true },
        { name: 'Usage analytics', included: true },
      ]
    }
  ]
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signup')
  const { isAuthenticated } = useAuthStore()

  const handleSelectPlan = (planName: string) => {
    if (planName === 'Starter') {
      setAuthMode('signup')
      setAuthModalOpen(true)
    } else {
      // For paid plans, redirect to checkout (demo purposes)
      if (isAuthenticated) {
        alert(`This would redirect to checkout for ${planName} plan`)
      } else {
        setAuthMode('signup')
        setAuthModalOpen(true)
      }
    }
  }

  const currentPlans = plans[billingCycle]

  return (
    <>
      <div className="py-20 sm:py-32">
        <Container>
          <div className="mx-auto max-w-4xl text-center">
            <h1 className="mb-4 text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
              Choose your
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {' '}perfect plan
              </span>
            </h1>
            <p className="mb-8 text-xl text-muted-foreground sm:text-2xl">
              Start free, upgrade when you need more credits. All plans include core writing features.
            </p>

            {/* Billing Toggle */}
            <Tabs value={billingCycle} onValueChange={(value) => setBillingCycle(value as 'monthly' | 'yearly')} className="mb-12">
              <TabsList className="grid w-fit grid-cols-2 mx-auto">
                <TabsTrigger value="monthly">Monthly</TabsTrigger>
                <TabsTrigger value="yearly" className="relative">
                  Yearly
                  <Badge variant="secondary" className="ml-2 text-xs">Save 20%</Badge>
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Plans Grid */}
          <div className="grid gap-8 lg:grid-cols-3">
            {currentPlans.map((plan) => (
              <Card key={plan.name} className={`relative ${plan.popular ? 'border-primary shadow-lg scale-105' : ''}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-primary text-primary-foreground">
                      <Star className="mr-1 h-3 w-3" />
                      Most Popular
                    </Badge>
                  </div>
                )}
                
                <CardHeader className="text-center">
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-base">{plan.description}</CardDescription>
                  
                  <div className="pt-4">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-4xl font-bold">
                        ${plan.price}
                      </span>
                      {plan.originalPrice && (
                        <span className="text-lg text-muted-foreground line-through">
                          ${plan.originalPrice}
                        </span>
                      )}
                      <span className="text-muted-foreground">
                        /{billingCycle === 'monthly' ? 'month' : 'month, billed yearly'}
                      </span>
                    </div>
                    
                    <div className="mt-2 flex items-center justify-center gap-1 text-sm text-muted-foreground">
                      <span>{plan.credits.toLocaleString()} credits/month</span>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger>
                            <HelpCircle className="h-3 w-3" />
                          </TooltipTrigger>
                          <TooltipContent>
                            <p>1 credit ≈ 100 AI tokens. Basic editing is free.</p>
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                  </div>
                </CardHeader>

                <CardContent>
                  <Button 
                    className="mb-6 w-full" 
                    variant={plan.popular ? 'default' : 'outline'}
                    onClick={() => handleSelectPlan(plan.name)}
                  >
                    {plan.price === 0 ? 'Start Free' : 'Choose Plan'}
                  </Button>

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature.name} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        ) : (
                          <X className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />
                        )}
                        <span className={`text-sm ${feature.included ? '' : 'text-muted-foreground'}`}>
                          {feature.name}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* What are credits explainer */}
          <div className="mt-16 mx-auto max-w-3xl">
            <Card className="bg-muted/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5" />
                  What are credits?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 text-sm text-muted-foreground">
                <p>
                  Credits power Assignly's AI features. Here's how they work:
                </p>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Uses Credits:</h4>
                    <ul className="space-y-1">
                      <li>• Research assistance (~50 credits)</li>
                      <li>• Draft generation (~100-200 credits)</li>
                      <li>• Citation formatting (~10 credits)</li>
                      <li>• Originality analysis (~30 credits)</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-2">Always Free:</h4>
                    <ul className="space-y-1">
                      <li>• Manual text editing</li>
                      <li>• Document organization</li>
                      <li>• Export to PDF/DOCX</li>
                      <li>• Template access</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* FAQ */}
          <div className="mt-16 text-center">
            <h3 className="mb-4 text-2xl font-bold">Frequently Asked Questions</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <div className="text-left">
                <h4 className="mb-2 font-semibold">Can I change plans anytime?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes! Upgrade or downgrade at any time. Unused credits roll over for one month.
                </p>
              </div>
              <div className="text-left">
                <h4 className="mb-2 font-semibold">Is there a student discount?</h4>
                <p className="text-sm text-muted-foreground">
                  Students with a .edu email get 50% off any paid plan. Just verify your student status.
                </p>
              </div>
              <div className="text-left">
                <h4 className="mb-2 font-semibold">What happens if I exceed my credits?</h4>
                <p className="text-sm text-muted-foreground">
                  Your account won't be blocked. You'll be prompted to upgrade or wait for next month's credits.
                </p>
              </div>
              <div className="text-left">
                <h4 className="mb-2 font-semibold">Do you offer refunds?</h4>
                <p className="text-sm text-muted-foreground">
                  Yes, we offer a 30-day money-back guarantee on all paid plans. No questions asked.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </div>

      <AuthModal
        open={authModalOpen}
        onOpenChange={setAuthModalOpen}
        mode={authMode}
        onModeChange={setAuthMode}
      />
    </>
  )
}
