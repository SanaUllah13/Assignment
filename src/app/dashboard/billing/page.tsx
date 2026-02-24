'use client'

import { useState } from 'react'
import { CreditCard, Download, Calendar, Check, AlertCircle, ArrowUpRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'

interface BillingHistory {
  id: string
  date: Date
  amount: number
  status: 'paid' | 'pending' | 'failed'
  description: string
  invoice: string
}

const billingHistory: BillingHistory[] = [
  {
    id: '1',
    date: new Date('2024-01-15'),
    amount: 29.99,
    status: 'paid',
    description: 'Assignly Pro - Monthly Subscription',
    invoice: 'INV-2024-001'
  },
  {
    id: '2',
    date: new Date('2023-12-15'),
    amount: 29.99,
    status: 'paid',
    description: 'Assignly Pro - Monthly Subscription',
    invoice: 'INV-2023-012'
  },
  {
    id: '3',
    date: new Date('2023-11-15'),
    amount: 29.99,
    status: 'paid',
    description: 'Assignly Pro - Monthly Subscription',
    invoice: 'INV-2023-011'
  }
]

const plans = [
  {
    name: 'Starter',
    price: 9.99,
    yearlyPrice: 99.99,
    credits: 100,
    features: [
      'Basic AI assistance',
      'Standard templates',
      'Export to PDF/Word',
      'Email support'
    ]
  },
  {
    name: 'Pro',
    price: 29.99,
    yearlyPrice: 299.99,
    credits: 500,
    features: [
      'Advanced AI assistance',
      'Premium templates',
      'Priority support',
      'Plagiarism detection',
      'Advanced citations',
      'Custom export formats'
    ]
  },
  {
    name: 'Team',
    price: 79.99,
    yearlyPrice: 799.99,
    credits: 2000,
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Admin dashboard',
      'Bulk operations',
      'API access',
      'Custom integrations'
    ]
  }
]

export default function BillingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly')
  
  // Mock current subscription data
  const currentPlan = {
    name: 'Pro',
    price: 29.99,
    status: 'active',
    nextBilling: new Date('2024-02-15'),
    creditsUsed: 187,
    creditsTotal: 500
  }

  const creditsProgress = (currentPlan.creditsUsed / currentPlan.creditsTotal) * 100

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Billing & Subscription</h1>
        <p className="text-muted-foreground">
          Manage your subscription, view usage, and billing history
        </p>
      </div>

      {/* Current Plan */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              Current Plan
              <Badge variant="default">Active</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex items-baseline space-x-2">
                <span className="text-2xl font-bold">Assignly {currentPlan.name}</span>
                <span className="text-muted-foreground">${currentPlan.price}/month</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Next billing: {currentPlan.nextBilling.toLocaleDateString()}
              </p>
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Credits Used</span>
                <span>{currentPlan.creditsUsed} / {currentPlan.creditsTotal}</span>
              </div>
              <Progress value={creditsProgress} className="h-2" />
              <p className="text-xs text-muted-foreground">
                {currentPlan.creditsTotal - currentPlan.creditsUsed} credits remaining
              </p>
            </div>

            <div className="flex space-x-2 pt-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex-1">
                    Change Plan
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-4xl">
                  <DialogHeader>
                    <DialogTitle>Change Your Plan</DialogTitle>
                    <DialogDescription>
                      Choose the plan that best fits your needs
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-6">
                    {/* Billing toggle */}
                    <div className="flex items-center justify-center space-x-4">
                      <span className={billingCycle === 'monthly' ? 'font-medium' : 'text-muted-foreground'}>
                        Monthly
                      </span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
                      >
                        {billingCycle === 'monthly' ? 'Switch to Yearly' : 'Switch to Monthly'}
                      </Button>
                      <span className={billingCycle === 'yearly' ? 'font-medium' : 'text-muted-foreground'}>
                        Yearly
                      </span>
                      {billingCycle === 'yearly' && (
                        <Badge variant="secondary">Save 17%</Badge>
                      )}
                    </div>

                    {/* Plans */}
                    <div className="grid md:grid-cols-3 gap-6">
                      {plans.map((plan) => (
                        <Card key={plan.name} className={plan.name === currentPlan.name ? 'ring-2 ring-primary' : ''}>
                          <CardHeader>
                            <div className="flex items-center justify-between">
                              <CardTitle>{plan.name}</CardTitle>
                              {plan.name === currentPlan.name && (
                                <Badge variant="default">Current</Badge>
                              )}
                            </div>
                            <div className="space-y-1">
                              <div className="text-3xl font-bold">
                                ${billingCycle === 'monthly' ? plan.price : plan.yearlyPrice}
                              </div>
                              <div className="text-sm text-muted-foreground">
                                per {billingCycle === 'monthly' ? 'month' : 'year'}
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-4">
                              <div className="text-sm">
                                <span className="font-medium">{plan.credits}</span> credits included
                              </div>
                              
                              <ul className="space-y-2 text-sm">
                                {plan.features.map((feature, index) => (
                                  <li key={index} className="flex items-start space-x-2">
                                    <Check className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                                    <span>{feature}</span>
                                  </li>
                                ))}
                              </ul>

                              <Button 
                                className="w-full" 
                                variant={plan.name === currentPlan.name ? 'outline' : 'default'}
                                disabled={plan.name === currentPlan.name}
                              >
                                {plan.name === currentPlan.name ? 'Current Plan' : 'Select Plan'}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button variant="outline">
                <CreditCard className="mr-2 h-4 w-4" />
                Update Payment
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded flex items-center justify-center">
                <CreditCard className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1">
                <div className="font-medium">•••• •••• •••• 4242</div>
                <div className="text-sm text-muted-foreground">Expires 12/2025</div>
              </div>
              <Badge variant="outline">Default</Badge>
            </div>

            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Next charge</span>
                <span className="font-medium">${currentPlan.price}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Billing date</span>
                <span>{currentPlan.nextBilling.toLocaleDateString()}</span>
              </div>
            </div>

            <Alert>
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Auto-renewal enabled</AlertTitle>
              <AlertDescription className="text-sm">
                Your subscription will automatically renew. Cancel anytime.
              </AlertDescription>
            </Alert>
          </CardContent>
        </Card>
      </div>

      {/* Billing History */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Billing History</CardTitle>
            <Button variant="outline" size="sm">
              <Download className="mr-2 h-4 w-4" />
              Download All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {billingHistory.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex items-center space-x-4">
                  <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-medium">{item.description}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.date.toLocaleDateString()} • {item.invoice}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <div className="font-medium">${item.amount.toFixed(2)}</div>
                    <Badge 
                      variant={item.status === 'paid' ? 'default' : item.status === 'pending' ? 'secondary' : 'destructive'}
                    >
                      {item.status}
                    </Badge>
                  </div>
                  
                  <Button variant="ghost" size="sm">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>

          {billingHistory.length === 0 && (
            <div className="text-center py-8">
              <Calendar className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No billing history</h3>
              <p className="text-muted-foreground">
                Your billing history will appear here once you have transactions
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Usage Analytics */}
      <Card>
        <CardHeader>
          <CardTitle>Usage This Month</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="space-y-2">
              <div className="text-2xl font-bold">{currentPlan.creditsUsed}</div>
              <div className="text-sm text-muted-foreground">Credits Used</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-2xl font-bold">24</div>
              <div className="text-sm text-muted-foreground">Assignments Created</div>
            </div>
            
            <div className="space-y-2">
              <div className="text-2xl font-bold">43.2k</div>
              <div className="text-sm text-muted-foreground">Words Generated</div>
            </div>
          </div>
          
          <div className="mt-6 pt-4 border-t">
            <Button variant="outline" className="w-full">
              <ArrowUpRight className="mr-2 h-4 w-4" />
              View Detailed Analytics
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
