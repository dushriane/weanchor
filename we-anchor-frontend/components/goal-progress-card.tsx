import { Anchor, MoreHorizontal, TrendingUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface GoalProgressCardProps {
  title: string
  category: string
  progress: number
  streak: number
  circleName: string
  status: "on-track" | "drifting" | "anchored"
}

export function GoalProgressCard({ title, category, progress, streak, circleName, status }: GoalProgressCardProps) {
  return (
    <Card className="anchor-shadow border-primary/10 hover:border-primary/20 transition-all group overflow-hidden">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-1">
            <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{title}</h3>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline" className="text-[10px] h-4 uppercase font-bold tracking-wider">
                {category}
              </Badge>
              <span>•</span>
              <span>{circleName}</span>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="h-8 w-8">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>

        <div className="flex items-center gap-6 mb-6">
          {/* Custom Anchor Progress Ring */}
          <div className="relative w-20 h-20 shrink-0">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="currentColor"
                strokeWidth="6"
                fill="none"
                className="text-primary/10"
              />
              <circle
                cx="40"
                cy="40"
                r="34"
                stroke="currentColor"
                strokeWidth="6"
                fill="none"
                strokeDasharray="213.6"
                strokeDashoffset={213.6 * (1 - progress / 100)}
                strokeLinecap="round"
                className={cn("transition-all duration-1000", status === "drifting" ? "text-warning" : "text-primary")}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col leading-none">
              <span className="text-xl font-bold">{progress}%</span>
            </div>
          </div>

          <div className="flex-1 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Daily Streak</span>
              <span className="font-bold flex items-center gap-1">
                <TrendingUp className="h-3 w-3 text-success" /> {streak} days
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Status</span>
              <span
                className={cn(
                  "font-bold text-[10px] uppercase px-2 py-0.5 rounded-full border",
                  status === "on-track" && "text-primary border-primary/20 bg-primary/5",
                  status === "drifting" && "text-warning border-warning/20 bg-warning/5",
                  status === "anchored" && "text-success border-success/20 bg-success/5",
                )}
              >
                {status.replace("-", " ")}
              </span>
            </div>
          </div>
        </div>

        <Button className="w-full bg-primary hover:bg-primary/90 rounded-lg group/btn">
          <Anchor className="mr-2 h-4 w-4 group-hover/btn:animate-bounce" />
          Check In
        </Button>
      </CardContent>
    </Card>
  )
}
