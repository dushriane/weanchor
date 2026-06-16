"use client"

import Link from "next/link"
import { Anchor, Users, Target, ArrowRight, CheckCircle2, Waves, Send } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"

export default function LandingPage() {
  const { toast } = useToast()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!name || !email || !message) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill in all fields",
      })
      return
    }

    toast({
      title: "Message Sent!",
      description: "We'll get back to you shortly",
    })

    setName("")
    setEmail("")
    setMessage("")
  }

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation */}
      <header className="px-4 lg:px-6 h-16 flex items-center border-b border-primary/10 bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="#">
          <Anchor className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary-800 dark:text-primary">WeAnchor</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors" href="#about">
            About
          </Link>
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Log In
            </Button>
          </Link>
          <Link href="/register">
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </Link>
        </nav>
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden pt-16 pb-24 md:pt-24 md:pb-32 lg:pt-32 lg:pb-48">
          <div className="absolute inset-0 wave-pattern opacity-50 -z-10" />
          <div className="container px-4 md:px-6 mx-auto text-center">
            <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary mb-6 animate-in fade-in slide-in-from-bottom-3 duration-1000">
              <span className="mr-2">✨</span>
              <span>Accountability redesigned for small circles</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-balance mb-6">
              Build on <span className="text-primary">Something Solid.</span>
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl lg:text-2xl text-pretty mb-10 leading-relaxed">
              Every great endeavor needs two things: an unwavering "We" and a steady "Anchor." Find your grounding in a
              collective commitment.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button
                  size="lg"
                  className="h-12 px-8 text-lg bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all hover:scale-105 active:scale-95"
                >
                  Start Your Circle <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="#features">
                <Button
                  variant="outline"
                  size="lg"
                  className="h-12 px-8 text-lg border-primary/20 hover:bg-primary/5 bg-transparent"
                >
                  See How It Works
                </Button>
              </Link>
            </div>

            {/* Visual Placeholder for Dashboard */}
            <div className="mt-16 md:mt-24 relative mx-auto max-w-5xl rounded-xl border border-primary/10 bg-card shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-1000 delay-300">
              <img src="/modern-nautical-productivity-dashboard-interface.jpg" alt="WeAnchor Dashboard Preview" className="w-full h-auto" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-24 bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Anchored in Mutual Support</h2>
              <p className="text-muted-foreground max-w-[600px] mx-auto text-lg">
                We've built the digital space where your small circle becomes the foundational support for each other's
                growth.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="group p-8 rounded-2xl bg-card border border-primary/10 anchor-shadow hover:border-primary/30 transition-all hover:-translate-y-1">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Small Circles</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Focus on what matters most. Private groups capped at 10 members ensure deep connections and real
                  accountability.
                </p>
              </div>
              <div className="group p-8 rounded-2xl bg-card border border-primary/10 anchor-shadow hover:border-primary/30 transition-all hover:-translate-y-1">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Target className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Goal Anchoring</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Don't just state a goal; anchor it within a network of mutual accountability. When you drift, your
                  circle pulls you back.
                </p>
              </div>
              <div className="group p-8 rounded-2xl bg-card border border-primary/10 anchor-shadow hover:border-primary/30 transition-all hover:-translate-y-1">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Waves className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Progress Ripples</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every check-in creates a positive ripple. Celebrate milestones and nudge those falling behind with
                  intuitive social features.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Pitch Section */}
        <section id="about" className="py-24 relative overflow-hidden">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                  In a world of shaky intentions, <span className="text-primary">build on something solid.</span>
                </h2>
                <div className="space-y-4">
                  {[
                    "Unwavering 'We' - Collective commitment to growth.",
                    "Steady 'Anchor' - Grounding for your goals.",
                    "Gentle Tugs - Mutual support when life gets in the way.",
                    "Foundational Support - Your inner circle, empowered.",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="h-6 w-6 text-success shrink-0 mt-0.5" />
                      <span className="text-lg text-muted-foreground">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4">
                  <Link href="/register">
                    <Button size="lg" className="bg-primary hover:bg-primary/90 px-8">
                      Join the Anchor Circle
                    </Button>
                  </Link>
                </div>
              </div>
              <div className="flex-1 relative">
                <div className="aspect-square rounded-full bg-primary/5 absolute -top-12 -left-12 w-64 h-64 -z-10 animate-pulse" />
                <div className="relative rounded-2xl border border-primary/20 bg-card p-2 shadow-2xl rotate-2">
                  <img src="/illustration-of-people-holding-an-anchor-together-.jpg" alt="Collective Support Illustration" className="rounded-xl" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-primary text-primary-foreground">
          <div className="container px-4 md:px-6 mx-auto text-center">
            <Anchor className="h-12 w-12 mx-auto mb-8 opacity-20" />
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to anchor your intentions?</h2>
            <p className="text-primary-foreground/80 max-w-[600px] mx-auto text-lg mb-10 leading-relaxed">
              Join thousands of small circles building better lives together. Free for your first circle of up to 10
              members.
            </p>
            <Link href="/register">
              <Button
                size="lg"
                variant="secondary"
                className="h-12 px-10 text-lg shadow-xl hover:scale-105 transition-transform"
              >
                Get Started for Free
              </Button>
            </Link>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 bg-muted/30">
          <div className="container px-4 md:px-6 mx-auto max-w-3xl">
            <Card className="anchor-shadow border-primary/10">
              <CardHeader className="text-center">
                <CardTitle className="text-3xl font-bold">Get in Touch</CardTitle>
                <CardDescription className="text-lg">
                  Have questions? We'd love to hear from you.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleContactSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="contact-name">Name</Label>
                      <Input
                        id="contact-name"
                        placeholder="Your name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="contact-email">Email</Label>
                      <Input
                        id="contact-email"
                        type="email"
                        placeholder="your@email.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-message">Message</Label>
                    <Textarea
                      id="contact-message"
                      placeholder="How can we help you?"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full" size="lg">
                    <Send className="mr-2 h-4 w-4" /> Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <footer className="border-t border-primary/10 py-12 bg-background">
        <div className="container px-4 md:px-6 mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <Anchor className="h-5 w-5 text-primary" />
            <span className="text-lg font-bold">WeAnchor</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} WeAnchor Inc. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link className="text-sm text-muted-foreground hover:text-primary" href="#">
              Privacy Policy
            </Link>
            <Link className="text-sm text-muted-foreground hover:text-primary" href="#">
              Terms of Service
            </Link>
            <Link className="text-sm text-muted-foreground hover:text-primary" href="#">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
