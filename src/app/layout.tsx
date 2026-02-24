import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { Container } from "@/components/ui/container";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: "Assignly - AI-Powered Academic Writing Assistant",
  description: "Write assignments faster and learn better with AI-powered research, drafting, and citation tools. From topic to polished draft with proper references.",
  keywords: "academic writing, AI assistant, research, citations, assignments, essays, students",
  authors: [{ name: "Assignly Team" }],
  creator: "Assignly",
  openGraph: {
    title: "Assignly - AI-Powered Academic Writing Assistant",
    description: "Write assignments faster and learn better with AI-powered research, drafting, and citation tools.",
    url: "https://assignly.com",
    siteName: "Assignly",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Assignly - AI-Powered Academic Writing Assistant",
    description: "Write assignments faster and learn better with AI-powered research, drafting, and citation tools.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased min-h-screen bg-background">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="relative flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </div>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
