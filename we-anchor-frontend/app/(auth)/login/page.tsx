"use client"

import Link from "next/link"
import { Anchor, ArrowLeft } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useMockAuth } from "@/lib/auth/mock-auth-context"
import { useToast } from "@/hooks/use-toast"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const { login } = useMockAuth()
  const router = useRouter()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    // Prevent full page reload on form submit
    e.preventDefault()
    setIsLoading(true)
    console.log("[Login] submit clicked", { email, passwordLength: password.length })

    try {
      const result = await login(email, password)
      console.log("[Login] auth result", result)

      if (result.success) {
        toast({
          title: "Success!",
          description: "You've been logged in successfully.",
        })
        
        setTimeout(() => {
          console.log("[Login] navigating to /dashboard")
          router.push("/dashboard")
        }, 500)
      } else {
        toast({
          variant: "destructive",
          title: "Login Failed",
          description: result.error || "Invalid email or password",
        })
      }
    } catch (error) {
      console.error("Login error:", error)
      toast({
        variant: "destructive",
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleQuickLogin = async (mockEmail: string) => {
    setEmail(mockEmail)
    setPassword("password123")
    setIsLoading(true)
    console.log("[Login] quick login", { mockEmail })

    const result = await login(mockEmail, "password123")
    
    if (result.success) {
      toast({
        title: "Success!",
        description: `Logged in as ${mockEmail.split('@')[0]}`,
      })
      setTimeout(() => {
        router.push("/dashboard")
      }, 500)
    } else {
      toast({
        variant: "destructive",
        title: "Quick Login Failed",
        description: result.error || "Try demo@weanchor.com (any password)",
      })
    }
    setIsLoading(false)
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 wave-pattern p-4">
      <div className="absolute top-8 left-8">
        <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>

      <Card className="w-full max-w-md anchor-shadow border-primary/10">
        <CardHeader className="space-y-1 text-center">
          <div className="flex justify-center mb-4">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
              <Anchor className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription>Log in to access your circles and active anchors.</CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="demo@weanchor.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Link href="#" className="text-sm text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="Any password (4+ chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={isLoading}
              />
            </div>
            <Button
              type="submit"
              className="w-full bg-primary hover:bg-primary/90"
              disabled={isLoading}
            >
              {isLoading ? "Logging in..." : "Log In"}
            </Button>
            
            <div className="text-xs text-muted-foreground text-center bg-muted/50 p-3 rounded-md border border-muted space-y-2">
              <div className="font-semibold mb-2">🔐 Development Mock Auth</div>
              <div className="text-[10px] mb-2 opacity-70">(any password 4+ chars works)</div>
              <div className="flex flex-col gap-1.5">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full text-xs h-8"
                  onClick={() => handleQuickLogin("demo@weanchor.com")}
                  disabled={isLoading}
                >
                  Quick Login: demo@weanchor.com
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full text-xs h-8"
                  onClick={() => handleQuickLogin("john@example.com")}
                  disabled={isLoading}
                >
                  Quick Login: john@example.com
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-full text-xs h-8"
                  onClick={() => handleQuickLogin("sarah@example.com")}
                  disabled={isLoading}
                >
                  Quick Login: sarah@example.com
                </Button>
              </div>
            </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-muted" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="w-full bg-transparent" type="button">
              Google
            </Button>
            <Button variant="outline" className="w-full bg-transparent" type="button">
              GitHub
            </Button>
          </div>
        </CardContent>
        </form>
        <CardFooter className="flex flex-wrap items-center justify-center gap-1 text-sm text-muted-foreground">
          Don't have an account?{" "}
          <Link href="/register" className="text-primary hover:underline font-medium">
            Sign up
          </Link>
        </CardFooter>
      </Card>
    </div>
  )
}
