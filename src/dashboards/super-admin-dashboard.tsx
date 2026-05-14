
import { Building2, DollarSign, CreditCard, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const metrics = [
  {
    title: "Total Schools Onboarded",
    value: "127",
    change: "+12 this month",
    icon: Building2,
    trend: "up",
  },
  {
    title: "Monthly Recurring Revenue",
    value: "$84,250",
    change: "+18% from last month",
    icon: DollarSign,
    trend: "up",
  },
  {
    title: "Active Subscriptions",
    value: "119",
    change: "8 pending renewal",
    icon: CreditCard,
    trend: "neutral",
  },
  {
    title: "Revenue Growth",
    value: "+23%",
    change: "vs. last quarter",
    icon: TrendingUp,
    trend: "up",
  },
]

const schools = [
  {
    id: "1",
    name: "Greenwood Academy",
    plan: "Enterprise",
    admin: "Sarah Johnson",
    adminEmail: "sarah@greenwood.edu",
    status: "active",
    students: 1250,
  },
  {
    id: "2",
    name: "Sunrise Public School",
    plan: "Pro",
    admin: "Michael Chen",
    adminEmail: "m.chen@sunrise.edu",
    status: "active",
    students: 890,
  },
  {
    id: "3",
    name: "St. Mary's High School",
    plan: "Basic",
    admin: "Emily Davis",
    adminEmail: "emily@stmarys.edu",
    status: "pending",
    students: 456,
  },
  {
    id: "4",
    name: "Riverside Academy",
    plan: "Enterprise",
    admin: "James Wilson",
    adminEmail: "j.wilson@riverside.edu",
    status: "active",
    students: 1100,
  },
  {
    id: "5",
    name: "Oak Valley School",
    plan: "Pro",
    admin: "Linda Brown",
    adminEmail: "linda@oakvalley.edu",
    status: "suspended",
    students: 678,
  },
]

export function SuperAdminDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Super Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of all schools and platform metrics</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {metric.title}
              </CardTitle>
              <metric.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <p className="text-xs text-muted-foreground mt-1">{metric.change}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Schools Table */}
      <Card>
        <CardHeader>
          <CardTitle>Client Schools List</CardTitle>
          <CardDescription>Manage all onboarded schools and their subscriptions</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>School Name</TableHead>
                <TableHead>Plan Type</TableHead>
                <TableHead>Admin Contact</TableHead>
                <TableHead>Students</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {schools.map((school) => (
                <TableRow key={school.id}>
                  <TableCell className="font-medium">{school.name}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        school.plan === "Enterprise"
                          ? "default"
                          : school.plan === "Pro"
                          ? "secondary"
                          : "outline"
                      }
                    >
                      {school.plan}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{school.admin}</div>
                      <div className="text-sm text-muted-foreground">{school.adminEmail}</div>
                    </div>
                  </TableCell>
                  <TableCell>{school.students.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        school.status === "active"
                          ? "default"
                          : school.status === "pending"
                          ? "secondary"
                          : "destructive"
                      }
                      className={
                        school.status === "active"
                          ? "bg-success text-success-foreground"
                          : ""
                      }
                    >
                      {school.status.charAt(0).toUpperCase() + school.status.slice(1)}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
