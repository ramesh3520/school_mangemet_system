import * as React from "react"
import { Building2, Globe, Mail, Check, Plus } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

export function SchoolOnboardingView() {
  const [formData, setFormData] = React.useState({
    schoolName: "",
    subdomain: "",
    plan: "",
    ownerEmail: "",
  })

  const [showForm, setShowForm] = React.useState(false)
  const [isSubmitted, setIsSubmitted] = React.useState(false)

  const [schools, setSchools] = React.useState([
    {
      id: "1",
      name: "Greenwood Academy",
      plan: "Enterprise",
      admin: "Sarah Johnson",
      adminEmail: "sarah@greenwood.edu",
      status: "active",
      students: 1250,
    },
  ])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    setSchools((prev) => [
      ...prev,
      {
        id: crypto.randomUUID(),
        name: formData.schoolName,
        plan: formData.plan || "Basic",
        admin: "School Admin",
        adminEmail: formData.ownerEmail,
        status: "pending",
        students: 0,
      },
    ])

    setIsSubmitted(true)

    setTimeout(() => {
      setIsSubmitted(false)
      setShowForm(false)
      setFormData({
        schoolName: "",
        subdomain: "",
        plan: "",
        ownerEmail: "",
      })
    }, 1200)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">School Management</h1>
          <p className="text-muted-foreground">
            Manage and onboard school tenants
          </p>
        </div>

        {!showForm && (
          <Button onClick={() => setShowForm(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add School
          </Button>
        )}
      </div>

      {/* Add School Form */}
      {showForm && (
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-primary" />
              Add School
            </CardTitle>
            <CardDescription>
              Fill in the details to create a new school
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label>School Name</Label>
                <Input
                  value={formData.schoolName}
                  onChange={(e) =>
                    setFormData({ ...formData, schoolName: e.target.value })
                  }
                  required
                />
              </div>

              <div className="space-y-2">
                <Label>Subdomain</Label>
                <div className="flex gap-2">
                  <Globe className="h-4 w-4 mt-3 text-muted-foreground" />
                  <Input
                    value={formData.subdomain}
                    onChange={(e) =>
                      setFormData({ ...formData, subdomain: e.target.value })
                    }
                    required
                  />
                  <span className="text-sm mt-3 text-muted-foreground">
                    .edusaas.com
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Plan</Label>
                <Select
                  value={formData.plan}
                  onValueChange={(value) =>
                    setFormData({ ...formData, plan: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select plan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Basic">Basic</SelectItem>
                    <SelectItem value="Pro">Pro</SelectItem>
                    <SelectItem value="Enterprise">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Owner Email</Label>
                <div className="flex gap-2">
                  <Mail className="h-4 w-4 mt-3 text-muted-foreground" />
                  <Input
                    type="email"
                    value={formData.ownerEmail}
                    onChange={(e) =>
                      setFormData({ ...formData, ownerEmail: e.target.value })
                    }
                    required
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <Button type="submit" className="flex-1">
                  {isSubmitted ? (
                    <>
                      <Check className="mr-2 h-4 w-4" />
                      School Added
                    </>
                  ) : (
                    "Create School"
                  )}
                </Button>

                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* School List */}
      {!showForm && (
        <Card>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>School</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead>Admin</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {schools.map((school) => (
                  <TableRow key={school.id}>
                    <TableCell className="font-medium">{school.name}</TableCell>
                    <TableCell>
                      <Badge>{school.plan}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="text-sm">
                        <div>{school.admin}</div>
                        <div className="text-muted-foreground">
                          {school.adminEmail}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{school.students}</TableCell>
                    <TableCell>
                      <Badge variant="secondary">{school.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
