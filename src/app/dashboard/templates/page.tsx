'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Plus, FileText, Star, BookOpen, Users, Zap, Copy, Eye, Edit, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

interface Template {
  id: string
  title: string
  description: string
  category: 'essay' | 'research' | 'report' | 'creative'
  level: 'high-school' | 'undergrad' | 'graduate'
  estimatedLength: number
  style: string
  tone: string
  isPopular: boolean
  isFavorite: boolean
  usageCount: number
  prompt: string
  keyPoints: string[]
}

const templates: Template[] = [
  {
    id: '1',
    title: 'Argumentative Essay',
    description: 'A structured template for crafting compelling argumentative essays with clear thesis and evidence.',
    category: 'essay',
    level: 'undergrad',
    estimatedLength: 1500,
    style: 'MLA',
    tone: 'persuasive',
    isPopular: true,
    isFavorite: false,
    usageCount: 234,
    prompt: 'Write a well-structured argumentative essay that presents a clear thesis, supports it with evidence, and addresses counterarguments.',
    keyPoints: ['Clear thesis statement', 'Evidence-based arguments', 'Counterargument analysis', 'Strong conclusion']
  },
  {
    id: '2',
    title: 'Research Paper',
    description: 'Comprehensive template for academic research papers with literature review and methodology sections.',
    category: 'research',
    level: 'graduate',
    estimatedLength: 5000,
    style: 'APA',
    tone: 'academic',
    isPopular: true,
    isFavorite: true,
    usageCount: 189,
    prompt: 'Develop a comprehensive research paper that includes literature review, methodology, analysis, and conclusions.',
    keyPoints: ['Literature review', 'Research methodology', 'Data analysis', 'Academic citations']
  },
  {
    id: '3',
    title: 'Lab Report',
    description: 'Standard scientific lab report format with hypothesis, methods, results, and discussion.',
    category: 'report',
    level: 'undergrad',
    estimatedLength: 2000,
    style: 'APA',
    tone: 'neutral',
    isPopular: false,
    isFavorite: false,
    usageCount: 78,
    prompt: 'Create a structured lab report documenting experimental procedures, observations, and analysis.',
    keyPoints: ['Hypothesis formation', 'Experimental methods', 'Results presentation', 'Scientific discussion']
  },
  {
    id: '4',
    title: 'Literary Analysis',
    description: 'Template for analyzing literary works with focus on themes, characters, and literary devices.',
    category: 'essay',
    level: 'high-school',
    estimatedLength: 1200,
    style: 'MLA',
    tone: 'analytical',
    isPopular: true,
    isFavorite: false,
    usageCount: 156,
    prompt: 'Analyze a literary work by examining its themes, character development, and use of literary devices.',
    keyPoints: ['Theme analysis', 'Character development', 'Literary devices', 'Textual evidence']
  },
  {
    id: '5',
    title: 'Creative Writing Piece',
    description: 'Flexible template for creative writing including short stories, personal narratives, and fiction.',
    category: 'creative',
    level: 'undergrad',
    estimatedLength: 1000,
    style: 'Chicago',
    tone: 'creative',
    isPopular: false,
    isFavorite: true,
    usageCount: 92,
    prompt: 'Write an engaging creative piece that showcases your storytelling abilities and creative voice.',
    keyPoints: ['Compelling narrative', 'Character development', 'Descriptive language', 'Creative structure']
  },
  {
    id: '6',
    title: 'Business Case Study',
    description: 'Professional template for business case study analysis with strategic recommendations.',
    category: 'report',
    level: 'graduate',
    estimatedLength: 3000,
    style: 'Chicago',
    tone: 'professional',
    isPopular: false,
    isFavorite: false,
    usageCount: 67,
    prompt: 'Analyze a business case study and provide strategic recommendations based on thorough analysis.',
    keyPoints: ['Situation analysis', 'Problem identification', 'Strategic options', 'Recommendations']
  }
]

export default function TemplatesPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTab, setActiveTab] = useState('all')
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null)

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeTab === 'all' || 
                           activeTab === 'popular' && template.isPopular ||
                           activeTab === 'favorites' && template.isFavorite ||
                           template.category === activeTab
    
    return matchesSearch && matchesCategory
  })

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'essay': return <FileText className="h-4 w-4" />
      case 'research': return <BookOpen className="h-4 w-4" />
      case 'report': return <Users className="h-4 w-4" />
      case 'creative': return <Zap className="h-4 w-4" />
      default: return <FileText className="h-4 w-4" />
    }
  }

  const handleUseTemplate = (template: Template) => {
    // In a real app, this would redirect to the assignment wizard with pre-filled data
    console.log('Using template:', template.title)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Templates</h1>
          <p className="text-muted-foreground">
            Get started quickly with pre-made assignment templates
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Create Template
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="all">All Templates</TabsTrigger>
          <TabsTrigger value="popular">
            <Star className="mr-1 h-3 w-3" />
            Popular
          </TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="essay">Essays</TabsTrigger>
          <TabsTrigger value="research">Research</TabsTrigger>
          <TabsTrigger value="report">Reports</TabsTrigger>
          <TabsTrigger value="creative">Creative</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="mt-6">
          {filteredTemplates.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredTemplates.map((template) => (
                <Card key={template.id} className="hover:shadow-md transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="space-y-1 flex-1">
                        <div className="flex items-center space-x-2">
                          {getCategoryIcon(template.category)}
                          <CardTitle className="text-lg">{template.title}</CardTitle>
                          {template.isPopular && (
                            <Badge variant="secondary" className="text-xs">
                              <Star className="mr-1 h-2 w-2" />
                              Popular
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {template.description}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {/* Toggle favorite */}}
                      >
                        <Star className={`h-4 w-4 ${template.isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-2">
                        <Badge variant="outline" className="text-xs">
                          {template.level}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {template.style}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          ~{template.estimatedLength} words
                        </Badge>
                      </div>

                      <div className="text-sm text-muted-foreground">
                        Used {template.usageCount} times
                      </div>

                      <div className="flex space-x-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="flex-1">
                              <Eye className="mr-2 h-3 w-3" />
                              Preview
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-2xl">
                            <DialogHeader>
                              <DialogTitle>{template.title}</DialogTitle>
                              <DialogDescription>
                                {template.description}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <h4 className="font-semibold mb-2">Prompt</h4>
                                <p className="text-sm text-muted-foreground">
                                  {template.prompt}
                                </p>
                              </div>
                              <div>
                                <h4 className="font-semibold mb-2">Key Points</h4>
                                <ul className="text-sm text-muted-foreground space-y-1">
                                  {template.keyPoints.map((point, index) => (
                                    <li key={index}>• {point}</li>
                                  ))}
                                </ul>
                              </div>
                              <div className="flex space-x-2 pt-4">
                                <Button onClick={() => handleUseTemplate(template)}>
                                  Use Template
                                </Button>
                                <Button variant="outline">
                                  <Copy className="mr-2 h-4 w-4" />
                                  Duplicate
                                </Button>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                        
                        <Button size="sm" className="flex-1" onClick={() => handleUseTemplate(template)}>
                          Use Template
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <FileText className="mx-auto h-12 w-12 text-muted-foreground mb-4" />
                <h3 className="text-lg font-semibold mb-2">No templates found</h3>
                <p className="text-muted-foreground mb-4">
                  {searchQuery ? 'Try adjusting your search terms' : 'No templates available in this category'}
                </p>
                <Button>
                  <Plus className="mr-2 h-4 w-4" />
                  Create New Template
                </Button>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
