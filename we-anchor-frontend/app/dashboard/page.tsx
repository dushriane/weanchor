"use client"

import { cn } from "@/lib/utils"
import { Plus, Users, Target, Award, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { GoalProgressCard } from "@/components/goal-progress-card"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { useMockAuth } from "@/lib/auth/mock-auth-context"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function DashboardPage() {
  return (
    <ProtectedRoute>
      <DashboardContent />
    </ProtectedRoute>
  )
}

function DashboardContent() {
  const { user } = useMockAuth()
  const router = useRouter()
  const { toast } = useToast()
  const [isNewGoalOpen, setIsNewGoalOpen] = useState(false)
  const [goalTitle, setGoalTitle] = useState("")
  const [goalCategory, setGoalCategory] = useState("")
  const [goalDescription, setGoalDescription] = useState("")

  const handleNewGoal = () => {
    if (!goalTitle || !goalCategory) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill in goal title and category",
      })
      return
    }

    toast({
      title: "Goal Created!",
      description: `"${goalTitle}" has been added to your anchors`,
    })

    setGoalTitle("")
    setGoalCategory("")
    setGoalDescription("")
    setIsNewGoalOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar />

      <main className="flex-1 p-8">
        <header className="flex justify-between items-end mb-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold">Good Morning, {user?.name || 'User'}</h1>
            <p className="text-muted-foreground">Ready to anchor your goals today?</p>
          </div>
          <Button 
            className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
            onClick={() => setIsNewGoalOpen(true)}
          >
            <Plus className="mr-2 h-4 w-4" /> New Goal
          </Button>
        </header>

        {/* New Goal Dialog */}
        <Dialog open={isNewGoalOpen} onOpenChange={setIsNewGoalOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Goal</DialogTitle>
              <DialogDescription>Set a new anchor to stay accountable</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="goal-title">Goal Title</Label>
                <Input
                  id="goal-title"
                  placeholder="e.g., Morning Run (5km)"
                  value={goalTitle}
                  onChange={(e) => setGoalTitle(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal-category">Category</Label>
                <Select value={goalCategory} onValueChange={setGoalCategory}>
                  <SelectTrigger id="goal-category">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="health">Health</SelectItem>
                    <SelectItem value="learning">Learning</SelectItem>
                    <SelectItem value="work">Work</SelectItem>
                    <SelectItem value="personal">Personal</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="goal-description">Description (Optional)</Label>
                <Textarea
                  id="goal-description"
                  placeholder="What's this goal about?"
                  value={goalDescription}
                  onChange={(e) => setGoalDescription(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsNewGoalOpen(false)}>Cancel</Button>
              <Button onClick={handleNewGoal}>Create Goal</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard icon={Target} label="Active Goals" value="4" subValue="+1 this week" />
          <StatCard icon={Users} label="My Circles" value="3" subValue="2 active today" />
          <StatCard icon={Zap} label="Current Streak" value="12" subValue="Personal record!" />
          <StatCard icon={Award} label="Achievements" value="8" subValue="2 new badges" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Active Goals Section */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold">Active Anchors</h2>
              <Button 
                variant="link" 
                className="text-primary p-0"
                onClick={() => router.push("/dashboard/goals")}
              >
                View all
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <GoalProgressCard
                title="Morning Run (5km)"
                category="Health"
                progress={75}
                streak={8}
                circleName="Marathon Buddies"
                status="on-track"
              />
              <GoalProgressCard
                title="Read 20 Pages"
                category="Learning"
                progress={40}
                streak={3}
                circleName="Bookworms"
                status="drifting"
              />
              <GoalProgressCard
                title="Python Study"
                category="Work"
                progress={90}
                streak={15}
                circleName="Dev Squad"
                status="on-track"
              />
              <GoalProgressCard
                title="Meditation"
                category="Health"
                progress={100}
                streak={22}
                circleName="Zen Circle"
                status="anchored"
              />
            </div>
          </div>

          {/* Social / Circle Activity Feed */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold">Circle Activity</h2>
            <Card className="anchor-shadow border-primary/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Recent Ripples</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <ActivityItem user="Sarah K." action="anchored" goal="Morning Yoga" time="2h ago" avatar="SK" />
                <ActivityItem user="Marcus V." action="checked in" goal="Read 50 Pages" time="4h ago" avatar="MV" />
                <ActivityItem user="Jenna P." action="drifting" goal="Gym Session" time="6h ago" avatar="JP" isUrgent />
                <ActivityItem user="Chris T." action="anchored" goal="Deep Work" time="1d ago" avatar="CT" />
                <Button
                  variant="outline"
                  className="w-full mt-4 bg-transparent border-primary/20 text-primary hover:bg-primary/5"
                  onClick={() => router.push("/dashboard/activity")}
                >
                  See All Activity
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

function StatCard({
  icon: Icon,
  label,
  value,
  subValue,
}: { icon: any; label: string; value: string; subValue: string }) {
  return (
    <Card className="anchor-shadow border-primary/10 hover:-translate-y-1 transition-transform">
      <CardContent className="p-6 flex items-center gap-4">
        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="h-5 w-5 text-primary" />
        </div>
        <div>
          <p className="text-sm font-medium text-muted-foreground">{label}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold">{value}</span>
            <span className="text-[10px] text-success font-bold uppercase">{subValue}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function ActivityItem({
  user,
  action,
  goal,
  time,
  avatar,
  isUrgent,
}: { user: string; action: string; goal: string; time: string; avatar: string; isUrgent?: boolean }) {
  return (
    <div className="flex gap-4 items-start">
      <div
        className={cn(
          "h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
          isUrgent ? "bg-warning/20 text-warning ring-2 ring-warning/20 animate-pulse" : "bg-primary/10 text-primary",
        )}
      >
        {avatar}
      </div>
      <div className="flex-1 space-y-1">
        <p className="text-sm leading-none">
          <span className="font-bold">{user}</span> {action}{" "}
          <span className="font-medium italic text-primary">"{goal}"</span>
        </p>
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground uppercase font-bold">{time}</span>
          {isUrgent && (
            <Button
              variant="link"
              className="h-auto p-0 text-[10px] text-warning font-bold uppercase hover:no-underline"
            >
              Send Nudge
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
