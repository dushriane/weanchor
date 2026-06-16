"use client"

import { Plus, Filter, Search, Target, Clock, Check, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Badge } from "@/components/ui/badge"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

export default function GoalsPage() {
  return (
    <ProtectedRoute>
      <GoalsContent />
    </ProtectedRoute>
  )
}

function GoalsContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const { toast } = useToast()
  
  const [goalTitle, setGoalTitle] = useState("")
  const [goalCategory, setGoalCategory] = useState("")
  const [goalDescription, setGoalDescription] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleCreateGoal = () => {
    if (!goalTitle || !goalCategory) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fill in all required fields",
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
    setIsDialogOpen(false)
  }

  const handleCheckIn = (goalName: string) => {
    toast({
      title: "Checked In!",
      description: `Progress logged for "${goalName}"`,
    })
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar />

      <main className="flex-1 p-8">
        <header className="flex justify-between items-end mb-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold">My Goals</h1>
            <p className="text-muted-foreground">Track and manage your active anchors</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                <Plus className="mr-2 h-4 w-4" /> New Goal
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Goal</DialogTitle>
                <DialogDescription>
                  Set a new anchor to keep yourself accountable
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label htmlFor="goal-title">Goal Title *</Label>
                  <Input
                    id="goal-title"
                    placeholder="e.g., Morning Run (5km)"
                    value={goalTitle}
                    onChange={(e) => setGoalTitle(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal-category">Category *</Label>
                  <Select value={goalCategory} onValueChange={setGoalCategory}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="health">Health & Fitness</SelectItem>
                      <SelectItem value="work">Career & Work</SelectItem>
                      <SelectItem value="learning">Learning</SelectItem>
                      <SelectItem value="personal">Personal Growth</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goal-description">Description</Label>
                  <Textarea
                    id="goal-description"
                    placeholder="Describe your goal..."
                    value={goalDescription}
                    onChange={(e) => setGoalDescription(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateGoal}>Create Goal</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </header>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search goals..."
              className="pl-10"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Goals</SelectItem>
              <SelectItem value="on-track">On Track</SelectItem>
              <SelectItem value="drifting">Drifting</SelectItem>
              <SelectItem value="anchored">Anchored</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Goals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <GoalCard
            title="Morning Run (5km)"
            category="Health"
            progress={75}
            streak={8}
            status="on-track"
            onCheckIn={handleCheckIn}
          />
          <GoalCard
            title="Read 20 Pages"
            category="Learning"
            progress={40}
            streak={3}
            status="drifting"
            onCheckIn={handleCheckIn}
          />
          <GoalCard
            title="Python Study"
            category="Work"
            progress={90}
            streak={15}
            status="on-track"
            onCheckIn={handleCheckIn}
          />
          <GoalCard
            title="Meditation"
            category="Health"
            progress={100}
            streak={22}
            status="anchored"
            onCheckIn={handleCheckIn}
          />
        </div>
      </main>
    </div>
  )
}

function GoalCard({ title, category, progress, streak, status, onCheckIn }: any) {
  const statusColors = {
    "on-track": "bg-success/10 text-success border-success/20",
    "drifting": "bg-warning/10 text-warning border-warning/20",
    "anchored": "bg-primary/10 text-primary border-primary/20",
  }

  const statusIcons = {
    "on-track": Clock,
    "drifting": AlertCircle,
    "anchored": Check,
  }

  const StatusIcon = statusIcons[status as keyof typeof statusIcons] || Target

  return (
    <Card className="anchor-shadow border-primary/10 hover:border-primary/20 transition-all">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <CardTitle className="text-lg">{title}</CardTitle>
            <p className="text-sm text-muted-foreground mt-1">{category}</p>
          </div>
          <Badge className={statusColors[status as keyof typeof statusColors]}>
            <StatusIcon className="h-3 w-3 mr-1" />
            {status}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span className="font-bold">{progress}%</span>
          </div>
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t">
          <div className="text-sm">
            <span className="text-muted-foreground">Streak: </span>
            <span className="font-bold text-primary">{streak} days</span>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => onCheckIn(title)}
          >
            Check In
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
