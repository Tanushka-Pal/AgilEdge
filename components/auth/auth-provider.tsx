"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useSession, signIn, signOut } from "next-auth/react"

export type UserRole = "AGILE_MASTER" | "EMPLOYEE"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  companyName?: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (email: string, password: string, role: UserRole) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data: session, status } = useSession()
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (status === "loading") {
      setIsLoading(true)
      return
    }

    if (session?.user) {
      const userData: User = {
        id: session.user.id || "",
        email: session.user.email || "",
        name: session.user.name || "",
        role: (session.user.role as UserRole) || "EMPLOYEE",
        companyName: "Demo Company", // This would come from the database
      }
      setUser(userData)
    } else {
      setUser(null)
    }
    setIsLoading(false)
  }, [session, status])

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const result = await signIn("credentials", {
        email,
        password,
        redirect: false,
      })
      return result?.ok || false
    } catch (error) {
      console.error("Login error:", error)
      return false
    }
  }

  const register = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          role,
          name: email.split("@")[0], // Default name from email
          companyName: "Demo Company",
        }),
      })

      if (response.ok) {
        // After successful registration, sign in the user
        return await login(email, password)
      }
      return false
    } catch (error) {
      console.error("Registration error:", error)
      return false
    }
  }

  const logout = () => {
    signOut({ callbackUrl: "/login" })
  }

  return <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>{children}</AuthContext.Provider>
}
