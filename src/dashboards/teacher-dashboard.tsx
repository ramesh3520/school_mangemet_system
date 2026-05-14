
import { Clock, Users, CheckCircle, AlertCircle } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { cn } from "@/lib/utils"

const scheduleItems = [
  {
    id: "1",
    time: "08:00 - 08:45",
    subject: "Mathematics",
    class: "Grade 10-A",
    room: "Room 301",
    status: "completed",
  },
  {
    id: "2",
    time: "09:00 - 09:45",
    subject: "Mathematics",
    class: "Grade 9-B",
    room: "Room 204",
    status: "current",
  },
  {
    id: "3",
    time: "10:00 - 10:45",
    subject: "Algebra",
    class: "Grade 11-A",
    room: "Room 301",
    status: "upcoming",
  },
  {
    id: "4",
    time: "11:00 - 11:45",
    subject: "Free Period",
    class: "-",
    room: "-",
    status: "upcoming",
  },
  {
    id: "5",
    time: "12:00 - 12:45",
    subject: "Geometry",
    class: "Grade 10-B",
    room: "Room 205",
    status: "upcoming",
  },
  {
    id: "6",
    time: "14:00 - 14:45",
    subject: "Mathematics",
    class: "Grade 8-A",
    room: "Room 102",
    status: "upcoming",
  },
]

const attendanceStudents = [
  { id: "1", name: "Emma Wilson", rollNo: "001", present: true },
  { id: "2", name: "John Smith", rollNo: "002", present: true },
  { id: "3", name: "Sarah Davis", rollNo: "003", present: false },
  { id: "4", name: "Michael Brown", rollNo: "004", present: true },
  { id: "5", name: "Emily Johnson", rollNo: "005", present: true },
  { id: "6", name: "David Lee", rollNo: "006", present: true },
  { id: "7", name: "Anna Martinez", rollNo: "007", present: false },
  { id: "8", name: "James Anderson", rollNo: "008", present: true },
]

export function TeacherDashboard() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-foreground">Teacher Dashboard</h1>
        <p className="text-muted-foreground">Good morning! Here's your schedule for today.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Today's Classes
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">6</div>
            <p className="text-xs text-muted-foreground mt-1">1 completed, 5 remaining</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Students
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">186</div>
            <p className="text-xs text-muted-foreground mt-1">Across all assigned classes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Attendance Marked
            </CardTitle>
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1/6</div>
            <p className="text-xs text-muted-foreground mt-1">Classes attendance completed</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Tasks
            </CardTitle>
            <AlertCircle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground mt-1">Grade assignments, reports</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Schedule Timeline */}
        <Card>
          <CardHeader>
            <CardTitle>My Class Schedule</CardTitle>
            <CardDescription>Today's teaching timeline</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {scheduleItems.map((item) => (
                <div
                  key={item.id}
                  className={cn(
                    "flex items-start gap-4 p-3 rounded-lg border transition-colors",
                    item.status === "current" && "bg-accent border-primary",
                    item.status === "completed" && "bg-muted/50 opacity-60",
                    item.status === "upcoming" && "border-border"
                  )}
                >
                  <div className="text-sm font-medium text-muted-foreground min-w-20">
                    {item.time}
                  </div>
                  <div className="flex-1">
                    <div className="font-medium">{item.subject}</div>
                    <div className="text-sm text-muted-foreground">
                      {item.class} {item.room !== "-" && `• ${item.room}`}
                    </div>
                  </div>
                  <Badge
                    variant={
                      item.status === "current"
                        ? "default"
                        : item.status === "completed"
                        ? "secondary"
                        : "outline"
                    }
                  >
                    {item.status === "current"
                      ? "In Progress"
                      : item.status === "completed"
                      ? "Done"
                      : "Upcoming"}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Attendance */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Mark Attendance</CardTitle>
                <CardDescription>Grade 9-B • Mathematics</CardDescription>
              </div>
              <Badge variant="secondary">32 Students</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {attendanceStudents.map((student) => (
                <div
                  key={student.id}
                  className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      id={`student-${student.id}`}
                      defaultChecked={student.present}
                    />
                    <label
                      htmlFor={`student-${student.id}`}
                      className="text-sm font-medium cursor-pointer"
                    >
                      {student.name}
                    </label>
                  </div>
                  <span className="text-xs text-muted-foreground">#{student.rollNo}</span>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t">
              <Button className="flex-1">Submit Attendance</Button>
              <Button variant="outline">Mark All Present</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
