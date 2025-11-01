"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { BarChart3, Users, Calendar, Settings, Target, TrendingUp, CheckSquare, User, Zap, Menu, X, AlertTriangle } from "lucide-react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/components/auth/auth-provider"
import { cn } from "@/lib/utils"

export function DashboardSidebar() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { user } = useAuth()

  const masterNavItems = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "Team Management", href: "/dashboard/teams", icon: Users },
    { name: "Sprint Planning", href: "/dashboard/planning", icon: Calendar },
    { name: "OKR Alignment", href: "/dashboard/okrs", icon: Target },
    { name: "Analytics", href: "/dashboard/analytics", icon: TrendingUp },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ]

  const employeeNavItems = [
    { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
    { name: "My Tasks", href: "/dashboard/tasks", icon: CheckSquare },
    { name: "Performance", href: "/dashboard/performance", icon: TrendingUp },
    { name: "Burnout", href: "/dashboard/burnout", icon: AlertTriangle },
    { name: "Profile", href: "/dashboard/profile", icon: User },
  ]

  const navItems = user?.role === "AGILE_MASTER" ? masterNavItems : employeeNavItems

  return (
    <>
      {/* Mobile menu button */}
      <div className="lg:hidden fixed top-4 left-4 z-50">
        <Button variant="outline" size="icon" onClick={() => setIsOpen(!isOpen)} className="glass border-gradient">
          {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </Button>
      </div>

      {/* Sidebar */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-40 w-64 glass-sidebar transform transition-transform duration-200 ease-in-out lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex items-center px-6 py-4 border-b border-white/20">
            <div className="w-8 h-8 bg-gradient-to-br from-red-600 to-red-800 rounded-lg flex items-center justify-center mr-3 animate-glow">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-gradient">AgilEdge</span>
          </div>

          {/* User info */}
          <div className="px-6 py-4 border-b border-white/20">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-yellow-500 rounded-full flex items-center justify-center animate-glow">
                <span className="text-white font-medium">{user?.name?.charAt(0).toUpperCase()}</span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-black dark:text-white">{user?.name}</p>
                <Badge variant="secondary" className="text-xs status-info">
                  {user?.role === "AGILE_MASTER" ? "Agile Master" : "Employee"}
                </Badge>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-4 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
                    isActive
                      ? "glass-card text-red-600 dark:text-red-400 animate-glow"
                      : "text-black dark:text-white hover:bg-white/20 hover:text-red-600 dark:hover:text-red-400",
                  )}
                >
                  <item.icon className="w-5 h-5 mr-3" />
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Footer */}
          <div className="px-6 py-4 border-t border-white/20">
            <p className="text-xs text-black dark:text-white opacity-60">AgilEdge v1.0.0</p>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div className="fixed inset-0 z-30 bg-black bg-opacity-50 lg:hidden" onClick={() => setIsOpen(false)} />
      )}
    </>
  )
}
