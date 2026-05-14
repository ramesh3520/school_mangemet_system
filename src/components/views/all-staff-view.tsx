import * as React from 'react'
import {
  Search, Plus, Filter, Download, Mail, Phone, MoreVertical,
  Eye, Users, BookOpen, ClipboardCheck, Star, X,
  Shield, Briefcase, BadgeCheck
} from 'lucide-react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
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
const staffData = [
  { id: 'STF001', name: 'Dr. Robert Smith',  role: 'Principal',            department: 'Administration', email: 'robert.smith@school.edu', phone: '+1 234-567-9001', experience: '15 years', status: 'active', rating: 4.9, subjects: [] },
  { id: 'STF002', name: 'Maria Garcia',      role: 'Mathematics Teacher',  department: 'Mathematics',    email: 'maria.garcia@school.edu', phone: '+1 234-567-9002', experience: '8 years',  status: 'active', rating: 4.7, subjects: ['Grade 9', 'Grade 10'] },
  { id: 'STF003', name: 'James Wilson',      role: 'Science Teacher',      department: 'Science',        email: 'james.wilson@school.edu', phone: '+1 234-567-9003', experience: '5 years',  status: 'active', rating: 4.5, subjects: ['Grade 7', 'Grade 8'] },
  { id: 'STF004', name: 'David Kumar',       role: 'Science Teacher',      department: 'Science',        email: 'david.kumar@school.edu',  phone: '+1 234-567-9004', experience: '3 years',  status: 'active', rating: 4.3, subjects: ['Grade 6', 'Grade 7'] },
  { id: 'STF005', name: 'Lisa Anderson',     role: 'English Teacher',      department: 'English',        email: 'lisa.anderson@school.edu',phone: '+1 234-567-9005', experience: '10 years', status: 'on_leave', rating: 4.8, subjects: ['Grade 8', 'Grade 9'] },
  { id: 'STF006', name: 'Priya Nair',        role: 'Hindi Teacher',        department: 'Languages',      email: 'priya.nair@school.edu',   phone: '+1 234-567-9006', experience: '6 years',  status: 'active', rating: 4.6, subjects: ['Grade 5', 'Grade 6'] },
]

const departments = ['Administration','Mathematics','Science','English','Languages','History','Physical Education']
const avatarColors = ['bg-blue-500','bg-violet-500','bg-emerald-500','bg-amber-500','bg-rose-500','bg-cyan-500']
const getInitials  = (name: string) => name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0,2)

const deptColors: Record<string,string> = {
  Administration: '#3b5bdb', Mathematics: '#7c3aed', Science: '#059669',
  English: '#d97706', Languages: '#0284c7', History: '#e11d48', 'Physical Education': '#d97706',
}

function RatingStars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
      <span className="text-xs font-semibold text-foreground">{rating}</span>
    </div>
  )
}

// ──────────────── COMPONENT ────────────────
export function AllStaffView() {
  const [searchQuery, setSearchQuery]   = React.useState('')
  const [deptFilter, setDeptFilter]     = React.useState('all')
  const [isAddDialogOpen, setIsAdd]     = React.useState(false)
  const [isViewDialogOpen, setIsView]   = React.useState(false)
  const [selectedStaff, setSelectedStaff] = React.useState<typeof staffData[0] | null>(null)

  const filtered = staffData.filter((s) => {
    const q = searchQuery.toLowerCase()
    const matchSearch = s.name.toLowerCase().includes(q) || s.role.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
    const matchDept   = deptFilter === 'all' || s.department === deptFilter
    return matchSearch && matchDept
  })

  const totalActive  = staffData.filter((s) => s.status === 'active').length
  const onLeave      = staffData.filter((s) => s.status === 'on_leave').length
  const avgRating    = (staffData.reduce((a, s) => a + s.rating, 0) / staffData.length).toFixed(1)

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Staff</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {staffData.length} staff members across {departments.length} departments
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 text-sm">
            <Download className="h-4 w-4" /> Export
          </Button>
          <Button className="gap-2 text-sm shadow-md" onClick={() => setIsAdd(true)}>
            <Plus className="h-4 w-4" /> Add Staff
          </Button>
        </div>
      </div>

      {/* ── Summary Strip ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Staff',   value: staffData.length, icon: Users,         color: '#3b5bdb', bg: '#eef2ff' },
          { label: 'Active Today',  value: totalActive,      icon: BadgeCheck,    color: '#059669', bg: '#ecfdf5' },
          { label: 'On Leave',      value: onLeave,          icon: ClipboardCheck,color: '#d97706', bg: '#fffbeb' },
          { label: 'Avg Rating',    value: avgRating,        icon: Star,          color: '#7c3aed', bg: '#f5f3ff' },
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
              placeholder="Search by name, role or email…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 text-sm"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="w-full sm:w-52 text-sm">
              <Filter className="h-4 w-4 mr-1.5 text-muted-foreground" />
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* ── Staff Cards Grid ── */}
      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((staff, idx) => {
            const deptColor = deptColors[staff.department] || '#6b7280'
            const isActive  = staff.status === 'active'
            return (
              <div key={staff.id} className="card-elevated card-interactive rounded-xl p-5 flex flex-col gap-4">
                {/* Card Header */}
                <div className="flex items-start gap-3">
                  <div className="relative flex-shrink-0">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className={`${avatarColors[idx % avatarColors.length]} text-white text-sm font-bold`}>
                        {getInitials(staff.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full border-2 border-card ${isActive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-bold text-foreground truncate">{staff.name}</p>
                    <p className="text-xs text-muted-foreground truncate">{staff.role}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="inline-flex items-center text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: deptColor + '18', color: deptColor, border: `1px solid ${deptColor}22` }}>
                        {staff.department}
                      </span>
                      <RatingStars rating={staff.rating} />
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-7 w-7 -mr-1 -mt-1 text-muted-foreground hover:text-foreground">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-44">
                      <DropdownMenuItem className="text-xs gap-2 cursor-pointer" onClick={() => { setSelectedStaff(staff); setIsView(true) }}>
                        <Eye className="h-3.5 w-3.5" /> View Profile
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-xs gap-2 cursor-pointer">Edit Staff</DropdownMenuItem>
                      <DropdownMenuItem className="text-xs gap-2 cursor-pointer">Attendance History</DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-xs gap-2 cursor-pointer text-destructive focus:text-destructive">Remove</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                {/* Info */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Mail className="h-3.5 w-3.5 flex-shrink-0" />
                    <span className="truncate">{staff.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Phone className="h-3.5 w-3.5 flex-shrink-0" />
                    <span>{staff.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Briefcase className="h-3.5 w-3.5 flex-shrink-0" />
                    <span>{staff.experience} experience</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-2 border-t border-border">
                  <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full ${isActive ? 'badge-success' : 'badge-warning'}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                    {isActive ? 'Active' : 'On Leave'}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-xs text-primary h-7 gap-1"
                    onClick={() => { setSelectedStaff(staff); setIsView(true) }}
                  >
                    <Eye className="h-3 w-3" /> Profile
                  </Button>
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        <div className="card-elevated rounded-xl flex flex-col items-center justify-center py-16 text-center">
          <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center mb-4">
            <Users className="h-7 w-7 text-muted-foreground" />
          </div>
          <h3 className="text-sm font-semibold text-foreground mb-1">No staff found</h3>
          <p className="text-xs text-muted-foreground mb-4">Try adjusting your search or filters</p>
          <Button variant="outline" size="sm" onClick={() => { setSearchQuery(''); setDeptFilter('all') }}>Clear Filters</Button>
        </div>
      )}

      {/* ── Add Staff Dialog ── */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAdd}>
        <DialogContent className="sm:max-w-[580px]">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Add New Staff Member</DialogTitle>
            <DialogDescription className="text-xs">Fill in staff details. All fields marked * are required.</DialogDescription>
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
                <Label className="text-xs font-semibold">Role / Position *</Label>
                <Input placeholder="e.g. Mathematics Teacher" className="text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Department *</Label>
                <Select>
                  <SelectTrigger className="text-sm"><SelectValue placeholder="Select department" /></SelectTrigger>
                  <SelectContent>
                    {departments.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Email *</Label>
              <Input type="email" placeholder="staff@school.edu" className="text-sm" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Phone</Label>
                <Input type="tel" placeholder="+1 234-567-9000" className="text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Years of Experience</Label>
                <Input type="number" placeholder="e.g. 5" className="text-sm" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Address</Label>
              <Textarea placeholder="Enter address" rows={2} className="text-sm resize-none" />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsAdd(false)}>Cancel</Button>
            <Button size="sm" className="gap-1.5" onClick={() => setIsAdd(false)}>
              <Plus className="h-3.5 w-3.5" /> Save Staff Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ── View Profile Dialog ── */}
      <Dialog open={isViewDialogOpen} onOpenChange={setIsView}>
        <DialogContent className="sm:max-w-[440px]">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Staff Profile</DialogTitle>
          </DialogHeader>
          {selectedStaff && (() => {
            const idx = staffData.findIndex((s) => s.id === selectedStaff.id)
            const deptColor = deptColors[selectedStaff.department] || '#6b7280'
            const isActive  = selectedStaff.status === 'active'
            return (
              <div className="py-2">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 mb-4">
                  <div className="relative flex-shrink-0">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className={`${avatarColors[idx % avatarColors.length]} text-white text-xl font-bold`}>
                        {getInitials(selectedStaff.name)}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full border-2 border-card ${isActive ? 'bg-emerald-400' : 'bg-amber-400'}`} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-foreground">{selectedStaff.name}</h3>
                    <p className="text-xs text-muted-foreground">{selectedStaff.role}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                        style={{ background: deptColor + '18', color: deptColor }}>
                        {selectedStaff.department}
                      </span>
                      <RatingStars rating={selectedStaff.rating} />
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Staff ID', value: selectedStaff.id },
                    { label: 'Experience', value: selectedStaff.experience },
                    { label: 'Email', value: selectedStaff.email },
                    { label: 'Phone', value: selectedStaff.phone },
                  ].map((row) => (
                    <div key={row.label} className="p-3 rounded-lg bg-muted/40">
                      <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-0.5">{row.label}</p>
                      <p className="text-xs font-medium text-foreground break-all">{row.value}</p>
                    </div>
                  ))}
                  <div className="p-3 rounded-lg bg-muted/40 col-span-2">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mb-1">Status</p>
                    <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${isActive ? 'badge-success' : 'badge-warning'}`}>
                      {isActive ? 'Active' : 'On Leave'}
                    </span>
                  </div>
                </div>
              </div>
            )
          })()}
          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsView(false)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
