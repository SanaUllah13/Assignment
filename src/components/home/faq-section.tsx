import { Container } from '@/components/ui/container'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqs = [
  {
    question: 'How does Assignly help with academic integrity?',
    answer: 'Assignly is designed to support ethical academic writing. Our Originality Coach helps you develop your authentic voice and ensures proper citation practices. We don\'t provide "AI detection bypass" tools—instead, we guide you toward creating original work with proper attribution. All generated content should be reviewed, fact-checked, and personalized by you.'
  },
  {
    question: 'What citation formats does Assignly support?',
    answer: 'We support the three most common academic citation formats: APA (American Psychological Association), MLA (Modern Language Association), and Chicago Style. Our system automatically formats your references according to the style you choose and can switch between formats without losing your research.'
  },
  {
    question: 'Is Assignly suitable for all academic levels?',
    answer: 'Yes! Assignly works for high school, undergraduate, and graduate students. You can specify your academic level when creating assignments, and our AI adjusts its suggestions for complexity, vocabulary, and depth appropriate to your level.'
  },
  {
    question: 'How does the credit system work?',
    answer: 'Credits are used for AI-powered features like research assistance, draft generation, and citation formatting. Roughly 1 credit equals 100 tokens of AI processing. Basic editing and organizing don\'t consume credits. You can see your usage in real-time and upgrade your plan if needed.'
  },
  {
    question: 'Can I export my assignments to other programs?',
    answer: 'Absolutely! You can export your finished assignments as PDF files, Microsoft Word documents (.docx), plain text (.txt), or Markdown (.md) files. All formatting, citations, and references are preserved in the export.'
  },
  {
    question: 'What makes Assignly different from other AI writing tools?',
    answer: 'Assignly is specifically designed for academic writing with built-in ethical guidelines. We focus on helping you learn and improve your writing skills rather than replacing them. Features like the Originality Coach, proper citation integration, and academic-level content make us unique in the education space.'
  },
  {
    question: 'Do you store my assignments and personal data?',
    answer: 'Your privacy is important to us. Assignments are stored securely and encrypted. You maintain full ownership of your work. We don\'t share your content with third parties or use it for training AI models. You can delete your data anytime from your account settings.'
  },
  {
    question: 'Can I use Assignly for group projects?',
    answer: 'Our Pro and Team plans include collaboration features. You can share assignments with classmates, track different sections, and maintain version history. Each contributor\'s changes are tracked for accountability.'
  },
  {
    question: 'Is there a free trial available?',
    answer: 'Yes! You can try Assignly with our demo account, which includes limited credits to test all features. No credit card required. If you like what you see, you can upgrade to access more credits and advanced features.'
  }
]

export function FAQSection() {
  return (
    <section className="py-20 sm:py-32 bg-muted/30">
      <Container>
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl">
            Frequently Asked
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {' '}Questions
            </span>
          </h2>
          <p className="mb-16 text-lg text-muted-foreground sm:text-xl">
            Everything you need to know about Assignly, academic integrity, 
            and how we help you write better assignments.
          </p>
        </div>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {/* Additional Help */}
        <div className="mt-16 text-center">
          <div className="rounded-2xl bg-background/50 border p-8">
            <h3 className="mb-2 text-xl font-semibold">Still have questions?</h3>
            <p className="mb-4 text-muted-foreground">
              Our support team is here to help you succeed with your academic writing.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>📧</span>
                <span>support@assignly.com</span>
              </div>
              <div className="hidden sm:block h-4 w-px bg-border" />
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <span>💬</span>
                <span>Live chat available 9AM-9PM EST</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
