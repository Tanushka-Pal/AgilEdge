"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { AgileMasterDashboard } from "@/components/dashboard/agile-master-dashboard"
import { EmployeeDashboard } from "@/components/dashboard/employee-dashboard"

export default function DashboardPage() {
  const { user } = useAuth()

  if (!user) return null

  return user.role === "AGILE_MASTER" ? <AgileMasterDashboard /> : <EmployeeDashboard />
}
