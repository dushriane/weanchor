"use client"

import Link from "next/link"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Anchor, Target, Users, ArrowRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { useToast } from "@/hooks/use-toast"

export default function OnboardingPage() {
  return (
    <ProtectedRoute>
      <OnboardingContent />
    </ProtectedRoute>
  )
}

function OnboardingContent() {
  const [step, setStep] = useState(1)
  const [goal, setGoal] = useState("")
  const [circleType, setCircleType] = useState("")
  const router = useRouter()
  const { toast } = useToast()

  const totalSteps = 3

  const nextStep = () => setStep((s) => Math.min(s + 1, totalSteps))
  
  const handleComplete = () => {
    toast({
      title: "Welcome to WeAnchor!",
      description: "Your profile has been set up successfully.",
    })
    setTimeout(() => {
      router.push("/dashboard")
    }, 500)
  }

  return (
    <div className="min-h-screen bg-muted/30 wave-pattern flex items-center justify-center p-4">
      <div className="w-full max-w-xl space-y-8">
        {/* Progress Indicator */}
        <div className="flex justify-between items-center px-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={cn(
                  "h-10 w-10 rounded-full flex items-center justify-center transition-all duration-300",
                  step >= s ? "bg-primary text-white" : "bg-muted text-muted-foreground border border-primary/10",
                )}
              >
                {step > s ? <Check className="h-5 w-5" /> : s}
              </div>
              {s < 3 && (
                <div className={cn("h-1 w-16 sm:w-24 mx-2 rounded-full", step > s ? "bg-primary" : "bg-muted")} />
              )}
            </div>
          ))}
        </div>

        <Card className="anchor-shadow border-primary/10 overflow-hidden">
          <CardContent className="p-8">
            {step === 1 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-2 text-center">
                  <h2 className="text-3xl font-bold">Welcome, Traveler!</h2>
                  <p className="text-muted-foreground">Let's set up your profile for your circles.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-center mb-6">
                    <div className="h-24 w-24 rounded-full border-2 border-dashed border-primary/20 flex items-center justify-center bg-primary/5 hover:bg-primary/10 cursor-pointer transition-colors">
                      <Users className="h-8 w-8 text-primary/40" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">Tell us a bit about yourself</Label>
                    <Input 
                      id="bio" 
                      placeholder="What keeps you anchored?"
                      onChange={(e) => setGoal(e.target.value)}
                    />
                  </div>
                  <Button onClick={nextStep} className="w-full h-12 text-lg">
                    Next Step <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
                <div className="space-y-2 text-center">
                  <h2 className="text-3xl font-bold">Choose Your First Goal</h2>
                  <p className="text-muted-foreground">What's the first thing you want to anchor?</p>
                </div>
                <RadioGroup 
                  defaultValue="health" 
                  className="grid grid-cols-1 sm:grid-cols-2 gap-4"
                  onValueChange={(value) => setCircleType(value)}
                >
                  {[
                    { id: "health", label: "Health & Fitness", icon: Target },
                    { id: "work", label: "Career & Work", icon: Anchor },
                    { id: "learning", label: "Learning", icon: Users },
                    { id: "personal", label: "Personal Growth", icon: Users },
                  ].map((category) => (
                    <Label
                      key={category.id}
                      htmlFor={category.id}
                      className="flex flex-col items-center justify-center rounded-xl border-2 border-muted bg-popover p-4 hover:bg-primary/5 hover:border-primary/50 [&:has([data-state=checked])]:border-primary [&:has([data-state=checked])]:bg-primary/5 cursor-pointer transition-all"
                    >
                      <RadioGroupItem value={category.id} id={category.id} className="sr-only" />
                      <category.icon className="mb-3 h-6 w-6 text-primary" />
                      <span className="font-semibold">{category.label}</span>
                    </Label>
                  ))}
                </RadioGroup>
                <Button onClick={nextStep} className="w-full h-12 text-lg">
                  Next Step <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500 text-center">
                <div className="space-y-2">
                  <div className="flex justify-center mb-4">
                    <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center">
                      <Anchor className="h-8 w-8 text-success" />
                    </div>
                  </div>
                  <h2 className="text-3xl font-bold">You're Ready to Anchor!</h2>
                  <p className="text-muted-foreground">Your foundation is set. Now, let's dive into your dashboard.</p>
                </div>
                <Card className="bg-primary/5 border-primary/20 p-6">
                  <p className="text-primary-800 font-medium italic">
                    "Every great endeavor needs an unwavering We and a steady Anchor."
                  </p>
                </Card>
                <Button 
                  onClick={handleComplete}
                  className="w-full h-12 text-lg bg-primary hover:bg-primary/90"
                >
                  Go to Dashboard
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

function Waves(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 12c.6.5 1.2 1 2.5 1 3 0 3-2 5.5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      <path d="M2 18c.6.5 1.2 1 2.5 1 3 0 3-2 5.5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
    </svg>
  )
}
