
import * as React from "react"
import { CreditCard, Check, Building2, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"

interface Subscription {
  id: string
  schoolName: string
  plan: "free" | "basic" | "gold" | "enterprise"
  status: "active" | "trial" | "expired"
  mrr: number
  nextBilling: string
  usage: number
}

const subscriptions: Subscription[] = [
  { id: "1", schoolName: "Greenwood Academy", plan: "enterprise", status: "active", mrr: 299, nextBilling: "Feb 15, 2026", usage: 85 },
  { id: "2", schoolName: "Sunrise Public School", plan: "gold", status: "active", mrr: 99, nextBilling: "Feb 20, 2026", usage: 62 },
  { id: "3", schoolName: "St. Mary's High School", plan: "basic", status: "active", mrr: 49, nextBilling: "Feb 25, 2026", usage: 45 },
  { id: "4", schoolName: "Lincoln Elementary", plan: "free", status: "trial", mrr: 0, nextBilling: "Feb 10, 2026", usage: 30 },
  { id: "5", schoolName: "Oak Ridge Academy", plan: "gold", status: "active", mrr: 99, nextBilling: "Mar 1, 2026", usage: 78 },
]

const planColors = {
  free: "bg-muted text-muted-foreground",
  basic: "bg-chart-1/10 text-chart-1",
  gold: "bg-chart-3/10 text-chart-3",
  enterprise: "bg-chart-5/10 text-chart-5",
}

const statusColors = {
  active: "bg-chart-2/10 text-chart-2",
  trial: "bg-chart-3/10 text-chart-3",
  expired: "bg-destructive/10 text-destructive",
}

export function SubscriptionView() {
  const totalMRR = subscriptions.reduce((sum, s) => sum + s.mrr, 0)
  const activeCount = subscriptions.filter(s => s.status === "active").length
  const trialCount = subscriptions.filter(s => s.status === "trial").length

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Subscriptions</h1>
        <p className="text-muted-foreground">Manage school subscriptions and billing</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-chart-2/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-chart-2" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Monthly Recurring Revenue</p>
                <p className="text-2xl font-bold text-foreground">${totalMRR}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Active Subscriptions</p>
                <p className="text-2xl font-bold text-foreground">{activeCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-chart-3/10 flex items-center justify-center">
                <CreditCard className="h-6 w-6 text-chart-3" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Free Trials</p>
                <p className="text-2xl font-bold text-foreground">{trialCount}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subscriptions Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Subscriptions</CardTitle>
          <CardDescription>Overview of all school subscriptions</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {subscriptions.map((sub) => (
              <div
                key={sub.id}
                className="flex items-center justify-between p-4 rounded-lg border bg-card hover:bg-accent/50 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">{sub.schoolName}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge className={planColors[sub.plan]}>
                        {sub.plan.charAt(0).toUpperCase() + sub.plan.slice(1)}
                      </Badge>
                      <Badge className={statusColors[sub.status]}>
                        {sub.status.charAt(0).toUpperCase() + sub.status.slice(1)}
                      </Badge>
                    </div>
                  </div>
                </div>

                <div className="hidden md:flex items-center gap-8">
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Usage</p>
                    <div className="flex items-center gap-2">
                      <Progress value={sub.usage} className="w-20 h-2" />
                      <span className="text-sm font-medium">{sub.usage}%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">MRR</p>
                    <p className="font-semibold">${sub.mrr}/mo</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-muted-foreground">Next Billing</p>
                    <p className="text-sm">{sub.nextBilling}</p>
                  </div>
                </div>

                <Button variant="outline" size="sm">
                  Manage
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
