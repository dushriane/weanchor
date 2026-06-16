"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Anchor, LayoutDashboard, Target, Users, Settings, Bell, HelpCircle, LogOut } from "lucide-react"
import { cn } from "@/lib/utils"
import { useMockAuth } from "@/lib/auth/mock-auth-context"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const navItems = [
  { icon: LayoutDashboard, label: "Overview", href: "/dashboard" },
  { icon: Target, label: "My Goals", href: "/dashboard/goals" },
  { icon: Users, label: "My Circles", href: "/dashboard/circles" },
  { icon: Bell, label: "Notifications", href: "/dashboard/notifications" },
]

const bottomItems = [
  { icon: HelpCircle, label: "Help & Support", href: "/dashboard/help" },
  { icon: Settings, label: "Settings", href: "/dashboard/settings" },
]

export function DashboardSidebar() {
  const { user, logout } = useMockAuth()
  const pathname = usePathname()

  return (
    <aside className="w-64 border-r border-primary/10 bg-card flex flex-col h-screen sticky top-0">
      <div className="p-6">
        <Link href="/" className="flex items-center gap-2">
          <Anchor className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold tracking-tight text-primary-800 dark:text-primary">WeAnchor</span>
        </Link>
      </div>

      {/* User Profile */}
      {user && (
        <div className="px-4 py-3 mx-4 mb-4 bg-muted/50 rounded-lg">
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarImage src={user.avatar} alt={user.name} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.email}</p>
            </div>
          </div>
        </div>
      )}

      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:bg-primary/5 hover:text-primary",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="px-4 py-6 border-t border-primary/5 space-y-1">
        {bottomItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-muted-foreground hover:bg-primary/5 hover:text-primary transition-colors"
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
        <button 
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/5 transition-colors"
        >
          <LogOut className="h-4 w-4" />
          Logout
        </button>
      </div>
    </aside>
  )
}
