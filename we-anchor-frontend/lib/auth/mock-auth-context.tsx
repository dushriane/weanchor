"use client"

import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { useRouter } from "next/navigation"

// Mock user type
export interface MockUser {
  id: string
  email: string
  name: string
  avatar?: string
  circles: string[]
  anchors: string[]
}

// Mock users database - use these credentials to log in
const MOCK_USERS: MockUser[] = [
  {
    id: "1",
    email: "demo@weanchor.com",
    name: "Demo User",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Demo",
    circles: ["family", "work", "fitness"],
    anchors: ["morning-workout", "meditation", "reading"],
  },
  {
    id: "2",
    email: "john@example.com",
    name: "John Doe",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    circles: ["friends", "work"],
    anchors: ["gym", "study"],
  },
  {
    id: "3",
    email: "sarah@example.com",
    name: "Sarah Smith",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    circles: ["family"],
    anchors: ["yoga", "journaling"],
  },
]

interface AuthContextType {
  user: MockUser | null
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function MockAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check if user is logged in (from localStorage)
    const savedUser = localStorage.getItem("mockUser")
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser))
      } catch (error) {
        console.error("Failed to parse saved user:", error)
        localStorage.removeItem("mockUser")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800))

    // Mock authentication - any password works for demo users
    const foundUser = MOCK_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase())

    if (foundUser && password.length >= 4) {
      setUser(foundUser)
      localStorage.setItem("mockUser", JSON.stringify(foundUser))
      return { success: true }
    }

    if (!foundUser) {
      return { 
        success: false, 
        error: "User not found. Try: demo@weanchor.com, john@example.com, or sarah@example.com" 
      }
    }

    return { 
      success: false, 
      error: "Password must be at least 4 characters" 
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("mockUser")
    router.push("/login")
  }

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useMockAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useMockAuth must be used within MockAuthProvider")
  }
  return context
}
