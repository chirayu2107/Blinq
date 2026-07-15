"use client"

import { useState, useEffect, useMemo } from "react"
import { getSavingsGoals } from "@/lib/dummy-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { toast } from "sonner"
import { useDashboard } from "@/components/dashboard/dashboard-context"
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useCurrency } from "@/lib/currency"

export default function SavingsGoals() {
  const { symbol } = useCurrency()
  const { activeFilter } = useDashboard()
  const initialData = useMemo(() => getSavingsGoals(activeFilter), [activeFilter])
  const [goals, setGoals] = useState(initialData)
  
  const [open, setOpen] = useState(false)
  const [newGoalName, setNewGoalName] = useState("")
  const [newGoalTarget, setNewGoalTarget] = useState("")

  useEffect(() => {
    setGoals(initialData)
  }, [initialData])

  const handleAddGoal = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newGoalName || !newGoalTarget) return
    
    const target = parseFloat(newGoalTarget)
    if (isNaN(target)) {
      toast.error("Please enter a valid target amount")
      return
    }

    const newGoal = {
      id: Date.now(),
      name: newGoalName,
      target: target,
      current: 0,
      color: "bg-primary"
    }
    
    setGoals([...goals, newGoal])
    setNewGoalName("")
    setNewGoalTarget("")
    setOpen(false)
    toast.success("Goal added successfully!")
  }

  return (
    <Card className="col-span-1 md:col-span-1 lg:col-span-1 xl:col-span-3 order-3 xl:order-4 border-0 bg-card/50 backdrop-blur-md">
      <CardHeader className="flex flex-row items-start justify-between pb-4">
        <div className="space-y-1">
          <CardTitle>Savings Goals</CardTitle>
          <CardDescription>Track your progress over time</CardDescription>
        </div>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" size="sm" className="h-8 gap-1 bg-transparent">
              <Plus className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Add Goal</span>
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <form onSubmit={handleAddGoal}>
              <DialogHeader>
                <DialogTitle>Add New Savings Goal</DialogTitle>
                <DialogDescription>
                  Create a new target to track your savings.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">
                    Name
                  </Label>
                  <Input
                    id="name"
                    value={newGoalName}
                    onChange={(e) => setNewGoalName(e.target.value)}
                    placeholder="e.g. New Laptop"
                    className="col-span-3"
                  />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="target" className="text-right">
                    Target ({symbol})
                  </Label>
                  <Input
                    id="target"
                    type="number"
                    value={newGoalTarget}
                    onChange={(e) => setNewGoalTarget(e.target.value)}
                    placeholder="1500"
                    className="col-span-3"
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit">Save Goal</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        <div className="space-y-8 max-h-[300px] overflow-y-auto pr-4 -mr-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border">
          {goals.map((goal) => {
            const progress = (goal.current / goal.target) * 100
            
            return (
              <div key={goal.id} className="space-y-2">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-sm font-medium text-foreground block">{goal.name}</span>
                    <span className="text-xs text-muted-foreground">{symbol}{goal.current.toLocaleString()} / {symbol}{goal.target.toLocaleString()}</span>
                  </div>
                  <span className="text-sm font-bold text-foreground">{progress.toFixed(0)}%</span>
                </div>
                {/* Standard Progress bar styled with the goal's color */}
                <div className="w-full bg-secondary rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-full ${goal.color} transition-all duration-1000 ease-in-out`} 
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
