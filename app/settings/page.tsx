"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import DashboardLayout from "@/components/dashboard/dashboard-layout"
import SettingsContent from "@/components/settings/settings-content"

export default function SettingsPage() {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
    }
  }, [user, loading, router])

  if (loading || !user) {
    return (
      <DashboardLayout>
        <div className="flex h-[50vh] items-center justify-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
      </DashboardLayout>
    )
  }

  const profile = {
    id: user.id,
    full_name: user.fullName,
    email: user.email,
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-foreground font-sans">Settings</h1>
            <p className="text-muted-foreground text-lg mt-1">Manage your account and app preferences</p>
          </div>
        </div>
        <SettingsContent user={user} profile={profile} />
      </div>
    </DashboardLayout>
  )
}
