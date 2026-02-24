'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Search, Filter, FileText, Clock, MoreVertical, Eye, Download, Copy, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { useAssignmentStore } from '@/lib/store'

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState('all')
  const [filterSubject, setFilterSubject] = useState('all')
  
  const { assignments } = useAssignmentStore()

  // Mock assignments if none exist
  const mockAssignments = assignments.length === 0 ? [
    {
      id: '1',
      title: 'The Impact of Social Media on Mental Health',
      content: 'Social media has become...',
      level: 'undergrad',
      length: 2000,
      style: 'APA',
      tone: 'neutral',
      keyPoints: 'Mental health, social comparison, addiction',
      references: [],
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-20'),
      wordCount: 1847,
      status: 'completed'
    },
    {
      id: '2',
      title: 'Climate Change Solutions in Urban Planning',
      content: 'Urban planning plays a crucial role...',
      level: 'graduate',
      length: 3000,
      style: 'Chicago',
      tone: 'professor-like',
      keyPoints: 'Sustainability, green infrastructure, policy',
      references: [],
      createdAt: new Date('2024-01-10'),
      updatedAt: new Date('2024-01-12'),
      wordCount: 2156,
      status: 'draft'
    },
    {
      id: '3',
      title: 'Shakespeare\'s Use of Symbolism in Hamlet',
      content: 'William Shakespeare masterfully employs...',
      level: 'high-school',
      length: 1500,
      style: 'MLA',
      tone: 'accessible',
      keyPoints: 'Symbolism, themes, character analysis',
      references: [],
      createdAt: new Date('2024-01-05'),
      updatedAt: new Date('2024-01-08'),
      wordCount: 1423,
      status: 'completed'
    }
  ] : assignments

  const filteredAssignments = mockAssignments.filter(assignment => {
    const matchesSearch = assignment.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         assignment.keyPoints.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = filterStatus === 'all' || assignment.status === filterStatus
    const matchesSubject = filterSubject === 'all' || 
                          (filterSubject === 'science' && assignment.title.toLowerCase().includes('climate')) ||
                          (filterSubject === 'literature' && assignment.title.toLowerCase().includes('shakespeare')) ||
                          (filterSubject === 'psychology' && assignment.title.toLowerCase().includes('mental health'))
    
    return matchesSearch && matchesStatus && matchesSubject
  })

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Assignment History</h1>
        <p className="text-muted-foreground">
          View and manage all your past assignments
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Filter Assignments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search assignments..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="draft">Draft</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={filterSubject} onValueChange={setFilterSubject}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                <SelectItem value="science">Science</SelectItem>
                <SelectItem value="literature">Literature</SelectItem>
                <SelectItem value="psychology">Psychology</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Results */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">
            {filteredAssignments.length} assignment{filteredAssignments.length !== 1 ? 's' : ''}
          </h2>
          <div className="text-sm text-muted-foreground">
            Total words: {filteredAssignments.reduce((acc, a) => acc + a.wordCount, 0).toLocaleString()}
          </div>
        </div>

        {filteredAssignments.length > 0 ? (
          <div className="grid gap-4">
            {filteredAssignments.map((assignment) => (
              <Card key={assignment.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="space-y-3 flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="font-semibold text-lg">{assignment.title}</h3>
                        <Badge variant={assignment.status === 'completed' ? 'default' : 'secondary'}>
                          {assignment.status}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {assignment.level}
                        </Badge>
                      </div>
                      
                      <div className="flex items-center space-x-6 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-1">
                          <FileText className="h-3 w-3" />
                          <span>{assignment.wordCount.toLocaleString()} words</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{assignment.updatedAt.toLocaleDateString()}</span>
                        </div>
                        <div>
                          {assignment.style} • {assignment.tone}
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground">
                        Key points: {assignment.keyPoints}
                      </p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button variant="outline" size="sm">
                        <Eye className="mr-2 h-3 w-3" />
                        View
                      </Button>
                      
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Eye className="mr-2 h-4 w-4" />
                            Open
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Download className="mr-2 h-4 w-4" />
                            Export
                          </DropdownMenuItem>
                          <DropdownMenuItem>
                            <Copy className="mr-2 h-4 w-4" />
                            Duplicate
                          </DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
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
              <h3 className="text-lg font-semibold mb-2">No assignments found</h3>
              <p className="text-muted-foreground mb-4">
                {searchQuery || filterStatus !== 'all' || filterSubject !== 'all'
                  ? 'Try adjusting your search or filters'
                  : 'Create your first assignment to get started'
                }
              </p>
              <Button asChild>
                <Link href="/dashboard/new">
                  Create New Assignment
                </Link>
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
