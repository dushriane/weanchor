"use client"

import { Activity, Filter, Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { DashboardSidebar } from "@/components/dashboard-sidebar"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"
import { cn } from "@/lib/utils"

export default function ActivityPage() {
  return (
    <ProtectedRoute>
      <ActivityContent />
    </ProtectedRoute>
  )
}

function ActivityContent() {
  const [filterType, setFilterType] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")

  const activities = [
    { id: 1, user: "Sarah K.", action: "anchored", goal: "Morning Yoga", time: "2h ago", avatar: "SK", circle: "Zen Circle" },
    { id: 2, user: "Marcus V.", action: "checked in", goal: "Read 50 Pages", time: "4h ago", avatar: "MV", circle: "Bookworms" },
    { id: 3, user: "Jenna P.", action: "drifting", goal: "Gym Session", time: "6h ago", avatar: "JP", circle: "Marathon Buddies", isUrgent: true },
    { id: 4, user: "Chris T.", action: "anchored", goal: "Deep Work", time: "1d ago", avatar: "CT", circle: "Dev Squad" },
    { id: 5, user: "Alex M.", action: "checked in", goal: "Meditation", time: "1d ago", avatar: "AM", circle: "Zen Circle" },
    { id: 6, user: "Dana L.", action: "anchored", goal: "Python Study", time: "2d ago", avatar: "DL", circle: "Dev Squad" },
    { id: 7, user: "Tom R.", action: "checked in", goal: "Morning Run", time: "2d ago", avatar: "TR", circle: "Marathon Buddies" },
    { id: 8, user: "Lisa K.", action: "anchored", goal: "Writing", time: "3d ago", avatar: "LK", circle: "Creative Minds" },
  ]

  return (
    <div className="flex min-h-screen bg-muted/30">
      <DashboardSidebar />

      <main className="flex-1 p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold">Activity Feed</h1>
          <p className="text-muted-foreground">See what your circles are up to</p>
        </header>

        {/* Filters */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search activity..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[180px]">
              <Filter className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Activity</SelectItem>
              <SelectItem value="anchored">Anchored</SelectItem>
              <SelectItem value="checked-in">Check-ins</SelectItem>
              <SelectItem value="drifting">Drifting</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Activity List */}
        <div className="space-y-4">
          {activities.map((activity) => (
            <Card key={activity.id} className={cn(
              "anchor-shadow border-primary/10",
              activity.isUrgent && "border-warning/20 bg-warning/5"
            )}>
              <CardContent className="p-6">
                <div className="flex gap-4 items-start">
                  <div
                    className={cn(
                      "h-12 w-12 rounded-full flex items-center justify-center text-sm font-bold shrink-0",
                      activity.isUrgent ? "bg-warning/20 text-warning ring-2 ring-warning/20" : "bg-primary/10 text-primary",
                    )}
                  >
                    {activity.avatar}
                  </div>
                  <div className="flex-1 space-y-2">
                    <p className="text-sm leading-none">
                      <span className="font-bold">{activity.user}</span>{" "}
                      <span className={cn(
                        "font-medium",
                        activity.action === "anchored" && "text-green-600",
                        activity.action === "drifting" && "text-warning"
                      )}>
                        {activity.action}
                      </span>{" "}
                      <span className="font-medium italic text-primary">"{activity.goal}"</span>
                    </p>
                    <div className="flex items-center gap-4">
                      <span className="text-xs text-muted-foreground">{activity.circle}</span>
                      <span className="text-xs text-muted-foreground">•</span>
                      <span className="text-xs text-muted-foreground">{activity.time}</span>
                    </div>
                    {activity.isUrgent && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="mt-2 border-warning/50 text-warning hover:bg-warning/10"
                      >
                        Send Nudge
                      </Button>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
