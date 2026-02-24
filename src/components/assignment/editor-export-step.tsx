/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import {
  Download,
  FileText,
  Eye,
  Edit3,
  Clock,
  BarChart3,
  BookOpen,
  Link,
  Save
} from 'lucide-react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

interface EditorExportStepProps {
  data: any
  onChange: (data: any) => void
}

export function EditorExportStep({ data, onChange }: EditorExportStepProps) {
  const [isPreview, setIsPreview] = useState(false)
  const [exportFormat, setExportFormat] = useState('pdf')
  const [isExporting, setIsExporting] = useState(false)

  const wordCount = data.draft ? data.draft.split(' ').length : 0
  const charCount = data.draft ? data.draft.length : 0
  const readingTime = Math.ceil(wordCount / 200)

  const handleExport = async () => {
    setIsExporting(true)

    // Simulate export process
    await new Promise(resolve => setTimeout(resolve, 2000))

    // In a real app, this would trigger file download
    const blob = new Blob([data.draft], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${data.topic || 'assignment'}.${exportFormat === 'pdf' ? 'pdf' : exportFormat === 'docx' ? 'docx' : 'txt'}`
    a.click()

    setIsExporting(false)
  }

  const formatText = (format: string) => {
    // Basic text formatting - in a real app, this would use a rich text editor
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const selectedText = textarea.value.substring(start, end)

    if (!selectedText) return

    let formattedText = selectedText
    switch (format) {
      case 'bold':
        formattedText = `**${selectedText}**`
        break
      case 'italic':
        formattedText = `*${selectedText}*`
        break
      case 'citation':
        formattedText = `(${selectedText}, 2023)`
        break
    }

    const newText = textarea.value.substring(0, start) + formattedText + textarea.value.substring(end)
    onChange({ ...data, draft: newText })
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-4">
        {/* Main Editor */}
        <div className="md:col-span-3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Rich Text Editor</span>
                <div className="flex items-center space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setIsPreview(!isPreview)}
                  >
                    {isPreview ? <Edit3 className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}
                    {isPreview ? 'Edit' : 'Preview'}
                  </Button>
                  <Button size="sm" variant="ghost">
                    <Save className="mr-2 h-4 w-4" />
                    Save
                  </Button>
                </div>
              </CardTitle>
              <CardDescription>
                Refine your assignment with our writing tools
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Toolbar */}
              {!isPreview && (
                <div className="flex items-center space-x-2 mb-4 p-2 border rounded">
                  <Button size="sm" variant="ghost" onClick={() => formatText('bold')}>
                    <strong>B</strong>
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => formatText('italic')}>
                    <em>I</em>
                  </Button>
                  <Separator orientation="vertical" className="h-6" />
                  <Button size="sm" variant="ghost" onClick={() => formatText('citation')}>
                    <BookOpen className="h-4 w-4" />
                  </Button>
                  <Select defaultValue="12">
                    <SelectTrigger className="w-16 h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="10">10</SelectItem>
                      <SelectItem value="11">11</SelectItem>
                      <SelectItem value="12">12</SelectItem>
                      <SelectItem value="14">14</SelectItem>
                      <SelectItem value="16">16</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Content Area */}
              {isPreview ? (
                <div
                  className="prose prose-sm max-w-none border rounded-lg p-6 h-96 overflow-y-auto bg-background"
                  style={{ fontFamily: 'Georgia, serif', fontSize: '12pt', lineHeight: '1.5' }}
                  dangerouslySetInnerHTML={{
                    __html: data.draft
                      .replace(/\n\n/g, '</p><p>')
                      .replace(/\n/g, '<br>')
                      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                      .replace(/\*(.*?)\*/g, '<em>$1</em>')
                  }}
                />
              ) : (
                <Textarea
                  value={data.draft}
                  onChange={(e) => onChange({ ...data, draft: e.target.value })}
                  className="h-96 text-sm leading-relaxed resize-none"
                  style={{ fontFamily: 'Georgia, serif' }}
                  placeholder="Your assignment content will appear here..."
                />
              )}
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Word Count & Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Document Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  <BarChart3 className="mr-2 h-3 w-3" />
                  Words
                </span>
                <span className="font-medium">{wordCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  <FileText className="mr-2 h-3 w-3" />
                  Characters
                </span>
                <span className="font-medium">{charCount.toLocaleString()}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  <Clock className="mr-2 h-3 w-3" />
                  Reading time
                </span>
                <span className="font-medium">{readingTime} min</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span>Progress</span>
                <Badge variant={wordCount >= data.length * 0.9 ? "default" : "secondary"}>
                  {Math.round((wordCount / data.length) * 100)}%
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* References Panel */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center">
                <BookOpen className="mr-2 h-4 w-4" />
                References
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-xs text-muted-foreground space-y-2">
                <p>• Automatic citation detection</p>
                <p>• {data.style} format</p>
                <p>• ~{Math.ceil(wordCount / 150)} sources recommended</p>
              </div>
              <Button size="sm" variant="outline" className="w-full">
                <Link className="mr-2 h-3 w-3" />
                Manage Citations
              </Button>
            </CardContent>
          </Card>

          {/* Export Options */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Export Assignment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-medium">Format</label>
                <Select value={exportFormat} onValueChange={setExportFormat}>
                  <SelectTrigger className="h-8">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="docx">Word Document</SelectItem>
                    <SelectItem value="md">Markdown</SelectItem>
                    <SelectItem value="txt">Plain Text</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="text-xs text-muted-foreground space-y-1">
                <p>• Professional formatting</p>
                <p>• Preserved citations</p>
                <p>• Ready for submission</p>
              </div>

              <Button
                onClick={handleExport}
                disabled={!data.draft || isExporting}
                size="sm"
                className="w-full"
              >
                <Download className="mr-2 h-3 w-3" />
                {isExporting ? 'Exporting...' : 'Export'}
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader>
              <CardTitle className="text-sm">Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="w-full text-xs">
                    📊 Originality Coach
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Originality Analysis</DialogTitle>
                    <DialogDescription>
                      Review your writing for originality and proper attribution
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="text-sm font-medium mb-2">Analysis Results</h4>
                      <div className="space-y-2 text-sm text-muted-foreground">
                        <p>✅ No repetitive phrasing detected</p>
                        <p>✅ Good sentence length variation</p>
                        <p>⚠️ Consider adding more specific citations in paragraph 3</p>
                        <p>✅ Professional academic tone maintained</p>
                      </div>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Remember: This tool helps you improve your writing, not bypass AI detection.
                      Always ensure your work represents your own understanding and insights.
                    </p>
                  </div>
                </DialogContent>
              </Dialog>

              <Button variant="outline" size="sm" className="w-full text-xs">
                🔤 Check Grammar
              </Button>
              <Button variant="outline" size="sm" className="w-full text-xs">
                📝 Style Guide
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
