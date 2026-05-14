import * as React from 'react'
import {
    Search,
    Filter,
    Download,
    Clock,
    Calendar as CalendarIcon,
    CheckCircle2,
    AlertCircle,
    Coffee,
    LogIn,
    LogOut as LogOutIcon,
    Timer,
    TrendingUp,
    Users
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'

// Types for attendance records
type AttendanceStatus = 'checked_in' | 'checked_out' | 'not_arrived' | 'on_leave'

interface AttendanceRecord {
    staffId: string
    staffName: string
    department: string
    role: string
    checkInTime: string | null
    checkOutTime: string | null
    status: AttendanceStatus
    workingHours: number | null
    isLate: boolean
}

// Sample attendance data
const sampleAttendanceData: AttendanceRecord[] = [
    {
        staffId: 'STF001',
        staffName: 'Dr. Robert Smith',
        department: 'Administration',
        role: 'Principal',
        checkInTime: '08:45 AM',
        checkOutTime: null,
        status: 'checked_in',
        workingHours: null,
        isLate: false,
    },
    {
        staffId: 'STF002',
        staffName: 'Jennifer Lee',
        department: 'Mathematics',
        role: 'Mathematics Teacher',
        checkInTime: '09:15 AM',
        checkOutTime: null,
        status: 'checked_in',
        workingHours: null,
        isLate: true,
    },
    {
        staffId: 'STF003',
        staffName: 'David Kumar',
        department: 'Science',
        role: 'Science Teacher',
        checkInTime: '08:50 AM',
        checkOutTime: '05:30 PM',
        status: 'checked_out',
        workingHours: 8.67,
        isLate: false,
    },
    {
        staffId: 'STF004',
        staffName: 'Maria Garcia',
        department: 'Languages',
        role: 'English Teacher',
        checkInTime: null,
        checkOutTime: null,
        status: 'not_arrived',
        workingHours: null,
        isLate: false,
    },
    {
        staffId: 'STF005',
        staffName: 'James Wilson',
        department: 'Physical Education',
        role: 'Sports Coordinator',
        checkInTime: '08:30 AM',
        checkOutTime: null,
        status: 'checked_in',
        workingHours: null,
        isLate: false,
    },
    {
        staffId: 'STF006',
        staffName: 'Lisa Anderson',
        department: 'Library',
        role: 'Librarian',
        checkInTime: null,
        checkOutTime: null,
        status: 'on_leave',
        workingHours: null,
        isLate: false,
    },
]

export function StaffAttendanceView() {
    const [searchQuery, setSearchQuery] = React.useState('')
    const [departmentFilter, setDepartmentFilter] = React.useState('all')
    const [statusFilter, setStatusFilter] = React.useState('all')
    const [attendanceData, setAttendanceData] = React.useState<AttendanceRecord[]>(sampleAttendanceData)
    const selectedDate = new Date().toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })

    // Calculate statistics
    const stats = React.useMemo(() => {
        const total = attendanceData.length
        const checkedIn = attendanceData.filter(r => r.status === 'checked_in').length
        const checkedOut = attendanceData.filter(r => r.status === 'checked_out').length
        const notArrived = attendanceData.filter(r => r.status === 'not_arrived').length
        const onLeave = attendanceData.filter(r => r.status === 'on_leave').length
        const lateArrivals = attendanceData.filter(r => r.isLate).length

        return { total, checkedIn, checkedOut, notArrived, onLeave, lateArrivals }
    }, [attendanceData])

    // Filter attendance data
    const filteredData = React.useMemo(() => {
        return attendanceData.filter((record) => {
            const matchesSearch =
                record.staffName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                record.staffId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                record.role.toLowerCase().includes(searchQuery.toLowerCase())

            const matchesDepartment =
                departmentFilter === 'all' || record.department === departmentFilter

            const matchesStatus =
                statusFilter === 'all' || record.status === statusFilter

            return matchesSearch && matchesDepartment && matchesStatus
        })
    }, [attendanceData, searchQuery, departmentFilter, statusFilter])

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
    }

    const getStatusBadge = (status: AttendanceStatus) => {
        switch (status) {
            case 'checked_in':
                return (
                    <Badge className="bg-success text-success-foreground gap-1">
                        <CheckCircle2 className="h-3 w-3" />
                        Checked In
                    </Badge>
                )
            case 'checked_out':
                return (
                    <Badge variant="secondary" className="gap-1">
                        <LogOutIcon className="h-3 w-3" />
                        Checked Out
                    </Badge>
                )
            case 'not_arrived':
                return (
                    <Badge variant="outline" className="gap-1">
                        <AlertCircle className="h-3 w-3" />
                        Not Arrived
                    </Badge>
                )
            case 'on_leave':
                return (
                    <Badge variant="destructive" className="gap-1">
                        <Coffee className="h-3 w-3" />
                        On Leave
                    </Badge>
                )
        }
    }

    const handleCheckIn = (staffId: string) => {
        const currentTime = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        })
        const hour = new Date().getHours()
        const isLate = hour >= 9 // Late if check-in after 9 AM

        setAttendanceData(prev =>
            prev.map(record =>
                record.staffId === staffId
                    ? { ...record, checkInTime: currentTime, status: 'checked_in', isLate }
                    : record
            )
        )
    }

    const handleCheckOut = (staffId: string) => {
        const currentTime = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit'
        })

        setAttendanceData(prev =>
            prev.map(record => {
                if (record.staffId === staffId && record.checkInTime) {
                    // Calculate working hours (simplified calculation)
                    const workingHours = 8.5 // Placeholder - would calculate from actual times
                    return {
                        ...record,
                        checkOutTime: currentTime,
                        status: 'checked_out',
                        workingHours
                    }
                }
                return record
            })
        )
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-foreground">Staff Attendance</h1>
                    <p className="text-muted-foreground">
                        Track staff check-in/check-out and monitor attendance
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarIcon className="h-4 w-4" />
                    <span>{selectedDate}</span>
                </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
                        <Users className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.total}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Checked In</CardTitle>
                        <CheckCircle2 className="h-4 w-4 text-success" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-success">{stats.checkedIn}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Checked Out</CardTitle>
                        <LogOutIcon className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.checkedOut}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Not Arrived</CardTitle>
                        <AlertCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{stats.notArrived}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">On Leave</CardTitle>
                        <Coffee className="h-4 w-4 text-destructive" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-destructive">{stats.onLeave}</div>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Late Arrivals</CardTitle>
                        <TrendingUp className="h-4 w-4 text-warning" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-warning">{stats.lateArrivals}</div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters and Search */}
            <Card>
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                            <Input
                                placeholder="Search by name, ID, or role..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <Select value={departmentFilter} onValueChange={setDepartmentFilter}>
                            <SelectTrigger className="w-full sm:w-[200px]">
                                <Filter className="h-4 w-4 mr-2" />
                                <SelectValue placeholder="Filter by department" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Departments</SelectItem>
                                <SelectItem value="Administration">Administration</SelectItem>
                                <SelectItem value="Mathematics">Mathematics</SelectItem>
                                <SelectItem value="Science">Science</SelectItem>
                                <SelectItem value="Languages">Languages</SelectItem>
                                <SelectItem value="Physical Education">Physical Education</SelectItem>
                                <SelectItem value="Library">Library</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full sm:w-[200px]">
                                <Filter className="h-4 w-4 mr-2" />
                                <SelectValue placeholder="Filter by status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Status</SelectItem>
                                <SelectItem value="checked_in">Checked In</SelectItem>
                                <SelectItem value="checked_out">Checked Out</SelectItem>
                                <SelectItem value="not_arrived">Not Arrived</SelectItem>
                                <SelectItem value="on_leave">On Leave</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="outline" className="gap-2">
                            <Download className="h-4 w-4" />
                            Export
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Attendance Table */}
            <Card>
                <CardHeader>
                    <CardTitle>Today's Attendance</CardTitle>
                    <CardDescription>
                        Real-time check-in/check-out status for all staff members
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Staff</TableHead>
                                <TableHead>Department</TableHead>
                                <TableHead>Check-In</TableHead>
                                <TableHead>Check-Out</TableHead>
                                <TableHead>Working Hours</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {filteredData.length > 0 ? (
                                filteredData.map((record) => (
                                    <TableRow key={record.staffId}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Avatar className="h-8 w-8">
                                                    <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                                                        {getInitials(record.staffName)}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <p className="font-medium">{record.staffName}</p>
                                                    <p className="text-xs text-muted-foreground">{record.staffId}</p>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div>
                                                <p className="text-sm">{record.department}</p>
                                                <p className="text-xs text-muted-foreground">{record.role}</p>
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            {record.checkInTime ? (
                                                <div className="flex items-center gap-2">
                                                    <Clock className="h-3 w-3 text-muted-foreground" />
                                                    <span className="text-sm">{record.checkInTime}</span>
                                                    {record.isLate && (
                                                        <Badge variant="outline" className="text-xs text-warning border-warning">
                                                            Late
                                                        </Badge>
                                                    )}
                                                </div>
                                            ) : (
                                                <span className="text-sm text-muted-foreground">—</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {record.checkOutTime ? (
                                                <div className="flex items-center gap-2">
                                                    <Clock className="h-3 w-3 text-muted-foreground" />
                                                    <span className="text-sm">{record.checkOutTime}</span>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-muted-foreground">—</span>
                                            )}
                                        </TableCell>
                                        <TableCell>
                                            {record.workingHours ? (
                                                <div className="flex items-center gap-2">
                                                    <Timer className="h-3 w-3 text-muted-foreground" />
                                                    <span className="text-sm font-medium">
                                                        {record.workingHours.toFixed(1)}h
                                                    </span>
                                                </div>
                                            ) : (
                                                <span className="text-sm text-muted-foreground">—</span>
                                            )}
                                        </TableCell>
                                        <TableCell>{getStatusBadge(record.status)}</TableCell>
                                        <TableCell className="text-right">
                                            <div className="flex justify-end gap-2">
                                                {record.status === 'on_leave' ? null : record.status === 'not_arrived' || record.status === 'checked_out' ? (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="gap-1"
                                                        onClick={() => handleCheckIn(record.staffId)}
                                                    >
                                                        <LogIn className="h-3 w-3" />
                                                        Check In
                                                    </Button>
                                                ) : record.status === 'checked_in' ? (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="gap-1"
                                                        onClick={() => handleCheckOut(record.staffId)}
                                                    >
                                                        <LogOutIcon className="h-3 w-3" />
                                                        Check Out
                                                    </Button>
                                                ) : null}
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center py-8">
                                        <div className="flex flex-col items-center gap-2">
                                            <Search className="h-8 w-8 text-muted-foreground" />
                                            <p className="text-sm text-muted-foreground">
                                                No staff members found matching your filters
                                            </p>
                                            <Button
                                                variant="outline"
                                                size="sm"
                                                onClick={() => {
                                                    setSearchQuery('')
                                                    setDepartmentFilter('all')
                                                    setStatusFilter('all')
                                                }}
                                            >
                                                Clear Filters
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    )
}
