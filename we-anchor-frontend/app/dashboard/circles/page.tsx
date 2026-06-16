"use client"

import { Plus, Users, Shield, Link2, MessageSquare, Heart, Anchor, Send, UserPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { useToast } from "@/hooks/use-toast"
import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function CirclesPage() {
  return (
    <ProtectedRoute>
      <CirclesContent />
    </ProtectedRoute>
  )
}

function CirclesContent() {
  const { toast } = useToast()
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [isJoinOpen, setIsJoinOpen] = useState(false)
  const [isInviteOpen, setIsInviteOpen] = useState(false)
  const [circleName, setCircleName] = useState("")
  const [circleDescription, setCircleDescription] = useState("")
  const [circleVisibility, setCircleVisibility] = useState("")
  const [inviteCode, setInviteCode] = useState("")
  const [inviteEmail, setInviteEmail] = useState("")

  const handleCreateCircle = () => {
    if (!circleName || !circleVisibility) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill in circle name and visibility",
      })
      return
    }

    toast({
      title: "Circle Created!",
      description: `"${circleName}" is ready for members`,
    })

    setCircleName("")
    setCircleDescription("")
    setCircleVisibility("")
    setIsCreateOpen(false)
  }

  const handleJoinCircle = () => {
    if (!inviteCode) {
      toast({
        variant: "destructive",
        title: "Missing invite code",
        description: "Please enter a circle invite code",
      })
      return
    }

    toast({
      title: "Joined Circle!",
      description: "You're now part of the circle",
    })

    setInviteCode("")
    setIsJoinOpen(false)
  }

  const handleInviteMember = () => {
    if (!inviteEmail) {
      toast({
        variant: "destructive",
        title: "Missing email",
        description: "Please enter an email address",
      })
      return
    }

    toast({
      title: "Invitation Sent!",
      description: `Invitation sent to ${inviteEmail}`,
    })

    setInviteEmail("")
    setIsInviteOpen(false)
  }

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar />

      <main className="flex-1 p-8">
        <header className="flex justify-between items-end mb-8">
          <div className="space-y-1">
            <h1 className="text-3xl font-bold">My Circles</h1>
            <p className="text-muted-foreground">Manage your small accountability groups.</p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="bg-transparent border-primary/20 text-primary hover:bg-primary/5"
              onClick={() => setIsJoinOpen(true)}
            >
              <Link2 className="mr-2 h-4 w-4" /> Join Circle
            </Button>
            <Button 
              className="bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20"
              onClick={() => setIsCreateOpen(true)}
            >
              <Plus className="mr-2 h-4 w-4" /> Create Circle
            </Button>
          </div>
        </header>

        {/* Create Circle Dialog */}
        <Dialog open={isCreateOpen} onOpenChange={setIsCreateOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create New Circle</DialogTitle>
              <DialogDescription>Start a new accountability group</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="circle-name">Circle Name</Label>
                <Input
                  id="circle-name"
                  placeholder="e.g., Marathon Buddies"
                  value={circleName}
                  onChange={(e) => setCircleName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="circle-visibility">Visibility</Label>
                <Select value={circleVisibility} onValueChange={setCircleVisibility}>
                  <SelectTrigger id="circle-visibility">
                    <SelectValue placeholder="Select visibility" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="private">Private - Invite only</SelectItem>
                    <SelectItem value="public">Public - Anyone can join</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="circle-description">Description (Optional)</Label>
                <Textarea
                  id="circle-description"
                  placeholder="What's this circle about?"
                  value={circleDescription}
                  onChange={(e) => setCircleDescription(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateOpen(false)}>Cancel</Button>
              <Button onClick={handleCreateCircle}>Create Circle</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Join Circle Dialog */}
        <Dialog open={isJoinOpen} onOpenChange={setIsJoinOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Join Circle</DialogTitle>
              <DialogDescription>Enter an invite code to join a circle</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="invite-code">Invite Code</Label>
                <Input
                  id="invite-code"
                  placeholder="e.g., ABC123XYZ"
                  value={inviteCode}
                  onChange={(e) => setInviteCode(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsJoinOpen(false)}>Cancel</Button>
              <Button onClick={handleJoinCircle}>Join Circle</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Invite Member Dialog */}
        <Dialog open={isInviteOpen} onOpenChange={setIsInviteOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite Member</DialogTitle>
              <DialogDescription>Send an invitation to join your circle</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="invite-email">Email Address</Label>
                <Input
                  id="invite-email"
                  type="email"
                  placeholder="friend@example.com"
                  value={inviteEmail}
                  onChange={(e) => setInviteEmail(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsInviteOpen(false)}>Cancel</Button>
              <Button onClick={handleInviteMember}>
                <Send className="mr-2 h-4 w-4" /> Send Invitation
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Active Circles */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Anchor className="h-5 w-5 text-primary" /> Active Anchors
            </h2>

            <CircleCard
              name="Marathon Buddies"
              type="Fitness"
              members={4}
              activeGoals={3}
              status="anchored"
              description="A tight-knit group pushing each other to cross the finish line."
              onInvite={() => setIsInviteOpen(true)}
            />

            <CircleCard
              name="Dev Squad"
              type="Work"
              members={6}
              activeGoals={5}
              status="drifting"
              description="Coworkers focusing on professional development and deep work habits."
              onInvite={() => setIsInviteOpen(true)}
            />
          </div>

          {/* Social Interactions & Notifications */}
          <div className="space-y-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <MessageSquare className="h-5 w-5 text-primary" /> Ripple Feed
            </h2>

            <Card className="anchor-shadow border-primary/10">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium">Recent Cheers & Nudges</CardTitle>
                <CardDescription>Stay connected with your circle members.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <SocialInteraction
                  user="Sarah K."
                  action="cheered"
                  target="your Morning Run"
                  time="2h ago"
                  icon={Heart}
                  iconColor="text-destructive"
                />
                <SocialInteraction
                  user="Marcus V."
                  action="sent a reminder"
                  target="Read 20 Pages"
                  time="4h ago"
                  icon={Anchor}
                  iconColor="text-primary"
                />
                <SocialInteraction
                  user="Chris T."
                  action="voted to approve"
                  target="Goal Adjustment"
                  time="1d ago"
                  icon={Shield}
                  iconColor="text-success"
                />

                <div className="pt-4 border-t border-primary/5">
                  <h4 className="text-xs font-bold uppercase text-muted-foreground mb-4 tracking-wider">
                    Group Suggestions
                  </h4>
                  <div className="bg-primary/5 rounded-lg p-4 flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Users className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">Overwhelm Warning</p>
                      <p className="text-xs text-muted-foreground">
                        You're in 3 circles. We suggest keeping it under 5 for maximum focus.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}

function CircleCard({ name, type, members, activeGoals, status, description, onInvite }: any) {
  const { toast } = useToast()

  const handleViewCircle = () => {
    toast({
      title: "Circle Details",
      description: `Viewing ${name}`,
    })
  }

  return (
    <Card className="anchor-shadow border-primary/10 hover:border-primary/20 transition-all overflow-hidden group">
      <CardHeader className="pb-2 flex flex-row items-start justify-between">
        <div className="space-y-1">
          <CardTitle className="group-hover:text-primary transition-colors">{name}</CardTitle>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider h-5">
              {type}
            </Badge>
            <span className="text-xs text-muted-foreground">{members}/10 members</span>
          </div>
        </div>
        <Badge
          className={
            status === "anchored"
              ? "bg-success/10 text-success border-success/20"
              : "bg-warning/10 text-warning border-warning/20"
          }
        >
          {status === "anchored" ? "Healthy Anchor" : "Needs Tug"}
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>

        <div className="flex items-center justify-between pt-2">
          <div className="flex -space-x-2">
            {[1, 2, 3, 4].map((i) => (
              <Avatar key={i} className="border-2 border-background w-8 h-8">
                <AvatarImage src={`/user-avatar-.jpg?height=32&width=32&query=user-avatar-${i}`} />
                <AvatarFallback>U{i}</AvatarFallback>
              </Avatar>
            ))}
            {members > 4 && (
              <div className="h-8 w-8 rounded-full bg-muted border-2 border-background flex items-center justify-center text-[10px] font-bold">
                +{members - 4}
              </div>
            )}
          </div>
          <div className="text-right">
            <p className="text-xs font-bold uppercase text-muted-foreground">Active Goals</p>
            <p className="text-lg font-bold text-primary">{activeGoals}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-2">
          <Button 
            variant="outline" 
            className="w-full bg-transparent border-primary/10 hover:bg-primary/5"
            onClick={handleViewCircle}
          >
            View Circle
          </Button>
          <Button 
            className="w-full bg-primary hover:bg-primary/90"
            onClick={onInvite}
          >
            <UserPlus className="mr-2 h-4 w-4" /> Invite
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}

function SocialInteraction({ user, action, target, time, icon: Icon, iconColor }: any) {
  return (
    <div className="flex gap-4 items-start">
      <div className={`h-8 w-8 rounded-full bg-muted flex items-center justify-center shrink-0`}>
        <Icon className={`h-4 w-4 ${iconColor}`} />
      </div>
      <div className="flex-1 space-y-1">
        <p className="text-sm leading-tight">
          <span className="font-bold">{user}</span> {action}{" "}
          <span className="font-medium text-primary">"{target}"</span>
        </p>
        <p className="text-[10px] text-muted-foreground uppercase font-bold">{time}</p>
      </div>
    </div>
  )
}
