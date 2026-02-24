'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Zap, 
  User, 
  LogOut, 
  Settings, 
  CreditCard,
  HelpCircle,
  Moon,
  Sun,
  Monitor
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { useAuthStore, useAssignmentStore } from '@/lib/store'

export function DashboardTopbar() {
  const { user, logout } = useAuthStore()
  const { isGenerating, setIsGenerating } = useAssignmentStore()
  const { setTheme } = useTheme()
  const router = useRouter()

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  const handleGenerate = () => {
    // This would trigger assignment generation
    setIsGenerating(true)
    // Simulate generation process
    setTimeout(() => {
      setIsGenerating(false)
    }, 3000)
  }

  const creditColor = 
    (user?.credits || 0) > 500 ? 'text-green-600' :
    (user?.credits || 0) > 200 ? 'text-yellow-600' : 'text-red-600'

  return (
    <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex h-16 items-center justify-between px-6">
        {/* Left side - Generate button */}
        <div className="flex items-center space-x-4">
          <Button 
            onClick={handleGenerate}
            disabled={isGenerating || !user?.credits}
            className="h-10"
          >
            <Zap className="mr-2 h-4 w-4" />
            {isGenerating ? 'Generating...' : 'Generate'}
          </Button>
          
          {isGenerating && (
            <div className="text-sm text-muted-foreground">
              AI is working on your assignment...
            </div>
          )}
        </div>

        {/* Right side - Credits and User menu */}
        <div className="flex items-center space-x-4">
          {/* Credits Display */}
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center space-x-2 rounded-lg bg-muted px-3 py-2">
                  <Zap className={`h-4 w-4 ${creditColor}`} />
                  <span className={`text-sm font-medium ${creditColor}`}>
                    {user?.credits?.toLocaleString() || 0}
                  </span>
                  <span className="text-xs text-muted-foreground">credits</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p>Available AI credits</p>
                <p className="text-xs">1 credit ≈ 100 AI tokens</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>

          {/* Theme Toggle */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm">
                <Sun className="h-4 w-4 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
                <span className="sr-only">Toggle theme</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setTheme('light')}>
                <Sun className="mr-2 h-4 w-4" />
                Light
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('dark')}>
                <Moon className="mr-2 h-4 w-4" />
                Dark
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setTheme('system')}>
                <Monitor className="mr-2 h-4 w-4" />
                System
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center space-x-2">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">{user?.name}</span>
                <Badge variant="secondary" className="hidden sm:inline">
                  {user?.plan}
                </Badge>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium">{user?.name}</p>
                  <p className="text-xs text-muted-foreground">{user?.email}</p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem asChild>
                <Link href="/dashboard/settings">
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/billing">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Billing
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/help">
                  <HelpCircle className="mr-2 h-4 w-4" />
                  Help Center
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  )
}
