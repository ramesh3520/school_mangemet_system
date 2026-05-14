import * as React from 'react'
import {
  Search, Filter, Download, UserPlus, MoreVertical,
  Mail, Phone, Eye, GraduationCap, TrendingUp,
  Users, AlertCircle, CheckCircle2, ChevronUp, X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Dialog, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'

// ──────────────── DATA ────────────────
const sampleStudents = [
  { id: 'STU001', name: 'Emma Wilson',     grade: 'Grade 5',  section: 'A', rollNo: '501', email: 'emma.wilson@school.edu',     phone: '+1 234-567-8901', status: 'active', feeStatus: 'paid',    attendance: 95, joined: 'Aug 2023' },
  { id: 'STU002', name: 'Alex Johnson',    grade: 'Grade 8',  section: 'B', rollNo: '802', email: 'alex.johnson@school.edu',    phone: '+1 234-567-8902', status: 'active', feeStatus: 'pending', attendance: 88, joined: 'Aug 2022' },
  { id: 'STU003', name: 'Sarah Davis',     grade: 'Grade 10', section: 'A', rollNo: '1001',email: 'sarah.davis@school.edu',     phone: '+1 234-567-8903', status: 'active', feeStatus: 'paid',    attendance: 92, joined: 'Aug 2021' },
  { id: 'STU004', name: 'Michael Brown',   grade: 'Grade 7',  section: 'C', rollNo: '703', email: 'michael.brown@school.edu',   phone: '+1 234-567-8904', status: 'active', feeStatus: 'overdue', attendance: 78, joined: 'Aug 2023' },
  { id: 'STU005', name: 'Olivia Martinez', grade: 'Grade 9',  section: 'A', rollNo: '901', email: 'olivia.martinez@school.edu', phone: '+1 234-567-8905', status: 'active', feeStatus: 'paid',    attendance: 97, joined: 'Aug 2022' },
  { id: 'STU006', name: 'James Lee',       grade: 'Grade 6',  section: 'B', rollNo: '602', email: 'james.lee@school.edu',       phone: '+1 234-567-8906', status: 'active', feeStatus: 'paid',    attendance: 90, joined: 'Aug 2023' },
]

const avatarColors = [
  'bg-blue-500', 'bg-violet-500', 'bg-emerald-500',
  'bg-amber-500', 'bg-rose-500', 'bg-cyan-500',
]

// ──────────────── HELPERS ────────────────
const getInitials = (name: string) =>
  name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)

const getFeeStatusConfig = (status: string) => {
  switch (status) {
    case 'paid':    return { label: 'Paid',    cls: 'badge-success', icon: CheckCircle2 }
    case 'pending': return { label: 'Pending', cls: 'badge-warning', icon: AlertCircle }
    case 'overdue': return { label: 'Overdue', cls: 'badge-error',   icon: AlertCircle }
    default:        return { label: status,    cls: 'badge-neutral', icon: AlertCircle }
  }
}

function AttendancePill({ pct }: { pct: number }) {
  const color = pct >= 90 ? '#059669' : pct >= 75 ? '#d97706' : '#ef4444'
  return (
    <div className="flex items-center gap-2">
      <div className="relative w-16 h-1.5 rounded-full bg-muted overflow-hidden">
        <div className="absolute inset-y-0 left-0 rounded-full transition-all" style={{ width: `${pct}%`, background: color }} />
      </div>
      <span className="text-xs font-semibold tabular-nums" style={{ color }}>{pct}%</span>
    </div>
  )
}

// ──────────────── COMPONENT ────────────────
export function AllStudentsView() {
  const [searchQuery, setSearchQuery]     = React.useState('')
  const [gradeFilter, setGradeFilter]     = React.useState('all')
  const [statusFilter, setStatusFilter]   = React.useState('all')
  const [isAddDialogOpen, setIsAddDialog] = React.useState(false)
  const [isViewDialogOpen, setIsViewDialog] = React.useState(false)
  const [isEditDialogOpen, setIsEditDialog] = React.useState(false)
  const [selectedStudent, setSelectedStudent] = React.useState<typeof sampleStudents[0] | null>(null)

  const filtered = sampleStudents.filter((s) => {
    const q = searchQuery.toLowerCase()
    const matchSearch = s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
    const matchGrade  = gradeFilter === 'all' || s.grade === gradeFilter
    const matchStatus = statusFilter === 'all' || s.feeStatus === statusFilter
    return matchSearch && matchGrade && matchStatus
  })

  const totalPaid    = sampleStudents.filter((s) => s.feeStatus === 'paid').length
  const totalPending = sampleStudents.filter((s) => s.feeStatus === 'pending').length
  const totalOverdue = sampleStudents.filter((s) => s.feeStatus === 'overdue').length
  const avgAttendance = Math.round(sampleStudents.reduce((a, s) => a + s.attendance, 0) / sampleStudents.length)

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Students</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {sampleStudents.length} enrolled students across all grades
          </p>
        </div>
        <Button className="gap-2 shadow-md text-sm" onClick={() => setIsAddDialog(true)}>
          <UserPlus className="h-4 w-4" />
          Add Student
        </Button>
      </div>

      {/* ── Summary Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Enrolled', value: sampleStudents.length, icon: Users, color: '#3b5bdb', bg: '#eef2ff' },
          { label: 'Fees Paid',      value: totalPaid,             icon: CheckCircle2, color: '#059669', bg: '#ecfdf5' },
          { label: 'Fee Pending',    value: totalPending,          icon: AlertCircle, color: '#d97706', bg: '#fffbeb' },
          { label: 'Avg Attendance', value: `${avgAttendance}%`,   icon: TrendingUp, color: '#7c3aed', bg: '#f5f3ff' },
        ].map((card) => (
          <div key={card.label} className="card-elevated rounded-xl p-4 flex items-center gap-3">
            <div className="p-2.5 rounded-xl flex-shrink-0" style={{ background: card.bg }}>
              <card.icon className="h-5 w-5" style={{ color: card.color }} />
            </div>
            <div>
              <p className="text-lg font-bold text-foreground leading-none">{card.value}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{card.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Filters ── */}
      <div className="card-elevated rounded-xl p-4">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, ID or email…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 text-sm border-border bg-background"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Select value={gradeFilter} onValueChange={setGradeFilter}>
            <SelectTrigger className="w-full sm:w-40 text-sm">
              <Filter className="h-4 w-4 mr-1.5 text-muted-foreground" />
              <SelectValue placeholder="Grade" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Grades</SelectItem>
              {['Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10'].map((g) => (
                <SelectItem key={g} value={g}>{g}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:w-36 text-sm">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" className="gap-2 text-sm">
            <Download className="h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* ── Table ── */}
      <div className="card-elevated rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-border flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Student List</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              Showing {filtered.length} of {sampleStudents.length} students
            </p>
          </div>
          {(gradeFilter !== 'all' || statusFilter !== 'all' || searchQuery) && (
            <Button variant="ghost" size="sm" className="text-xs text-primary gap-1" onClick={() => { setSearchQuery(''); setGradeFilter('all'); setStatusFilter('all') }}>
              <X className="h-3 w-3" /> Clear filters
            </Button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/40">
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">Student</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Grade</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3 hidden md:table-cell">Contact</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Attendance</th>
                  <th className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 py-3">Fee Status</th>
                  <th className="px-4 py-3 w-10"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((student, idx) => {
                  const fee = getFeeStatusConfig(student.feeStatus)
                  return (
                    <tr key={student.id} className="table-row-hover transition-colors">
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-3">
                          <Avatar className="h-9 w-9 flex-shrink-0">
                            <AvatarFallback className={`${avatarColors[idx % avatarColors.length]} text-white text-xs font-bold`}>
                              {getInitials(student.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="text-sm font-semibold text-foreground leading-none">{student.name}</p>
                            <p className="text-xs text-muted-foreground mt-0.5">{student.id} · Roll {student.rollNo}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div>
                          <p className="text-sm font-medium text-foreground">{student.grade}</p>
                          <p className="text-xs text-muted-foreground">Section {student.section}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Mail className="h-3 w-3" />{student.email}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Phone className="h-3 w-3" />{student.phone}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <AttendancePill pct={student.attendance} />
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${fee.cls}`}>
                          <fee.icon className="h-3 w-3" />
                          {fee.label}
                        </span>
                      </td>
                      <td className="px-4 py-3.5">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuItem className="text-xs gap-2 cursor-pointer" onClick={() => { setSelectedStudent(student); setIsViewDialog(true) }}>
                              <Eye className="h-3.5 w-3.5" /> View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-xs gap-2 cursor-pointer" onClick={() => { setSelectedStudent(student); setIsEditDialog(true) }}>
                              Edit Student
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                              View Attendance
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-xs gap-2 cursor-pointer">
                              Fee History
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-xs gap-2 cursor-pointer text-destructive focus:text-destructive">
                              Remove Student
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <GraduationCap className="h-7 w-7 text-muted-foreground" />
            </div>
            <h3 className="text-sm font-semibold text-foreground mb-1">No students found</h3>
            <p className="text-xs text-muted-foreground mb-4 max-w-xs">
              Try adjusting your search or filter criteria
            </p>
            <Button variant="outline" size="sm" onClick={() => { setSearchQuery(''); setGradeFilter('all'); setStatusFilter('all') }}>
              Clear Filters
            </Button>
          </div>
        )}
      </div>

      {/* ── Add Dialog ── */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialog}>
        <DialogContent className="sm:max-w-[580px]">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Add New Student</DialogTitle>
            <DialogDescription className="text-xs">Fill in student details. All fields marked * are required.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">First Name *</Label>
                <Input placeholder="First name" className="text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Last Name *</Label>
                <Input placeholder="Last name" className="text-sm" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Grade *</Label>
                <Select>
                  <SelectTrigger className="text-sm"><SelectValue placeholder="Select grade" /></SelectTrigger>
                  <SelectContent>
                    {['Grade 5','Grade 6','Grade 7','Grade 8','Grade 9','Grade 10'].map((g) => (
                      <SelectItem key={g} value={g}>{g}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Section *</Label>
                <Select>
                  <SelectTrigger className="text-sm"><SelectValue placeholder="Select section" /></SelectTrigger>
                  <SelectContent>
                    {['A','B','C'].map((s) => <SelectItem key={s} value={s}>Section {s}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Email *</Label>
              <Input type="email" placeholder="student@school.edu" className="text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Phone</Label>
              <Input type="tel" placeholder="+1 234-567-8900" className="text-sm" />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Address</Label>
              <Textarea placeholder="Enter address" rows={2} className="text-sm resize-none" />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsAddDialog(false)}>Cancel</Button>
            <Button size="sm" className="gap-1.5" onClick={() => setIsAddDialog(false)}>
              <UserPlus className="h-3.5 w-3.5" /> Save Student
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── View Dialog ── */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialog}>
        <DialogContent className="sm:max-w-[460px]">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Student Profile</DialogTitle>
          </DialogHeader>
          {selectedStudent && (() => {
            const fee = getFeeStatusConfig(selectedStudent.feeStatus)
            const idx = sampleStudents.findIndex((s) => s.id === selectedStudent.id)
            return (
              <div className="py-2">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 mb-4">
                  <Avatar className="h-14 w-14">
                    <AvatarFallback className={`${avatarColors[idx % avatarColors.length]} text-white text-lg font-bold`}>
                      {getInitials(selectedStudent.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-base font-bold text-foreground">{selectedStudent.name}</h3>
                    <p className="text-xs text-muted-foreground">{selectedStudent.id} · {selectedStudent.grade} {selectedStudent.section}</p>
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full mt-1 ${fee.cls}`}>
                      <fee.icon className="h-3 w-3" />{fee.label}
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Roll Number', value: selectedStudent.rollNo },
                    { label: 'Joined', value: selectedStudent.joined },
                    { label: 'Email', value: selectedStudent.email },
                    { label: 'Phone', value: selectedStudent.phone },
                  ].map((row) => (
                    <div key={row.label} className="p-3 rounded-lg bg-muted/40">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">{row.label}</p>
                      <p className="text-xs font-medium text-foreground break-all">{row.value}</p>
                    </div>
                  ))}
                  <div className="p-3 rounded-lg bg-muted/40 col-span-2">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-1.5">Attendance</p>
                    <AttendancePill pct={selectedStudent.attendance} />
                  </div>
                </div>
              </div>
            )
          })()}
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsViewDialog(false)}>Close</Button>
            <Button size="sm" onClick={() => { setIsViewDialog(false); setIsEditDialog(true) }}>Edit Student</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── Edit Dialog ── */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialog}>
        <DialogContent className="sm:max-w-[580px]">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Edit Student</DialogTitle>
            <DialogDescription className="text-xs">Update student information below.</DialogDescription>
          </DialogHeader>
          {selectedStudent && (
            <div className="grid gap-4 py-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Name</Label>
                  <Input defaultValue={selectedStudent.name} className="text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Roll Number</Label>
                  <Input defaultValue={selectedStudent.rollNo} className="text-sm" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Grade</Label>
                  <Input defaultValue={selectedStudent.grade} className="text-sm" />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs font-semibold">Section</Label>
                  <Input defaultValue={selectedStudent.section} className="text-sm" />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Email</Label>
                <Input type="email" defaultValue={selectedStudent.email} className="text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Phone</Label>
                <Input type="tel" defaultValue={selectedStudent.phone} className="text-sm" />
              </div>
            </div>
          )}
          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsEditDialog(false)}>Cancel</Button>
            <Button size="sm" onClick={() => setIsEditDialog(false)}>Save Changes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
