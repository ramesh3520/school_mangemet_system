import * as React from 'react'
import { Clock, CheckCircle2, LogIn, LogOut as LogOutIcon, Calendar as CalendarIcon, History } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table'

// Sample attendance history - in a real app, this would come from the backend
const attendanceHistory = [
    {
        date: '2026-02-13',
        dayOfWeek: 'Thursday',
        checkIn: '08:45 AM',
        checkOut: '05:30 PM',
        workingHours: '8.75h',
        status: 'present' as const,
    },
    {
        date: '2026-02-12',
        dayOfWeek: 'Wednesday',
        checkIn: '09:10 AM',
        checkOut: '05:45 PM',
        workingHours: '8.58h',
        status: 'late' as const,
    },
    {
        date: '2026-02-11',
        dayOfWeek: 'Tuesday',
        checkIn: '08:30 AM',
        checkOut: '05:15 PM',
        workingHours: '8.75h',
        status: 'present' as const,
    },
    {
        date: '2026-02-10',
        dayOfWeek: 'Monday',
        checkIn: '08:55 AM',
        checkOut: '05:20 PM',
        workingHours: '8.42h',
        status: 'present' as const,
    },
    {
        date: '2026-02-07',
        dayOfWeek: 'Friday',
        checkIn: '08:40 AM',
        checkOut: '05:00 PM',
        workingHours: '8.33h',
        status: 'present' as const,
    },
    {
        date: '2026-02-06',
        dayOfWeek: 'Thursday',
        checkIn: '09:25 AM',
        checkOut: '05:50 PM',
        workingHours: '8.42h',
        status: 'late' as const,
    },
    {
        date: '2026-02-05',
        dayOfWeek: 'Wednesday',
        checkIn: '08:35 AM',
        checkOut: '05:10 PM',
        workingHours: '8.58h',
        status: 'present' as const,
    },
]

// Simulated current user data - in a real app, this would come from auth context
const currentUser = {
    id: 'STF002',
    name: 'Jennifer Lee',
    role: 'Mathematics Teacher',
    department: 'Mathematics',
    checkInTime: null as string | null,
    checkOutTime: null as string | null,
    status: 'not_checked_in' as 'checked_in' | 'checked_out' | 'not_checked_in',
}

export function MyAttendanceView() {
    const [attendanceState, setAttendanceState] = React.useState(currentUser)
    const [currentTime, setCurrentTime] = React.useState(new Date())

    // Update current time every second
    React.useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000)
        return () => clearInterval(timer)
    }, [])

    const handleCheckIn = () => {
        const time = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        })
        setAttendanceState({
            ...attendanceState,
            checkInTime: time,
            status: 'checked_in',
        })
    }

    const handleCheckOut = () => {
        const time = new Date().toLocaleTimeString('en-US', {
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        })
        setAttendanceState({
            ...attendanceState,
            checkOutTime: time,
            status: 'checked_out',
        })
    }

    const getInitials = (name: string) => {
        return name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2)
    }

    const calculateWorkingHours = () => {
        if (!attendanceState.checkInTime || !attendanceState.checkOutTime) return null
        // Simplified calculation - in real app would parse actual times
        return '8.5 hours'
    }

    const getStatusBadge = () => {
        switch (attendanceState.status) {
            case 'checked_in':
                return (
                    <Badge className="bg-success text-success-foreground text-lg px-4 py-2">
                        <CheckCircle2 className="h-5 w-5 mr-2" />
                        Checked In
                    </Badge>
                )
            case 'checked_out':
                return (
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                        <LogOutIcon className="h-5 w-5 mr-2" />
                        Checked Out
                    </Badge>
                )
            default:
                return (
                    <Badge variant="outline" className="text-lg px-4 py-2">
                        Not Checked In
                    </Badge>
                )
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-foreground">My Attendance</h1>
                    <p className="text-muted-foreground">
                        Check in when you arrive and check out when you leave
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <CalendarIcon className="h-4 w-4" />
                    <span>{currentTime.toLocaleDateString('en-US', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                    })}</span>
                </div>
            </div>

            {/* Current Time Display */}
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
                <CardContent className="pt-6">
                    <div className="text-center">
                        <p className="text-sm text-muted-foreground mb-2">Current Time</p>
                        <p className="text-5xl font-bold text-foreground">
                            {currentTime.toLocaleTimeString('en-US', {
                                hour: '2-digit',
                                minute: '2-digit',
                                second: '2-digit'
                            })}
                        </p>
                    </div>
                </CardContent>
            </Card>

            {/* User Profile Card */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <Avatar className="h-16 w-16">
                                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                                    {getInitials(attendanceState.name)}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-xl">{attendanceState.name}</CardTitle>
                                <CardDescription className="text-base">{attendanceState.role}</CardDescription>
                                <p className="text-sm text-muted-foreground mt-1">{attendanceState.department}</p>
                            </div>
                        </div>
                        {getStatusBadge()}
                    </div>
                </CardHeader>
            </Card>

            {/* Attendance Actions */}
            <div className="grid gap-6 md:grid-cols-2">
                {/* Check In Card */}
                <Card className={attendanceState.status === 'not_checked_in' ? 'border-primary shadow-lg' : ''}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <LogIn className="h-5 w-5" />
                            Check In
                        </CardTitle>
                        <CardDescription>
                            Mark your arrival for today
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {attendanceState.checkInTime ? (
                            <div className="p-4 bg-success/10 rounded-lg border border-success/20">
                                <p className="text-sm text-muted-foreground mb-1">Checked in at</p>
                                <p className="text-2xl font-bold text-success flex items-center gap-2">
                                    <Clock className="h-5 w-5" />
                                    {attendanceState.checkInTime}
                                </p>
                            </div>
                        ) : (
                            <div className="p-4 bg-muted rounded-lg">
                                <p className="text-sm text-muted-foreground text-center">
                                    You haven't checked in yet today
                                </p>
                            </div>
                        )}
                        <Button
                            className="w-full gap-2"
                            size="lg"
                            onClick={handleCheckIn}
                            disabled={attendanceState.status !== 'not_checked_in' && attendanceState.status !== 'checked_out'}
                        >
                            <LogIn className="h-5 w-5" />
                            {attendanceState.checkInTime ? 'Check In Again' : 'Check In Now'}
                        </Button>
                    </CardContent>
                </Card>

                {/* Check Out Card */}
                <Card className={attendanceState.status === 'checked_in' ? 'border-primary shadow-lg' : ''}>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <LogOutIcon className="h-5 w-5" />
                            Check Out
                        </CardTitle>
                        <CardDescription>
                            Mark your departure for today
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {attendanceState.checkOutTime ? (
                            <div className="p-4 bg-secondary/50 rounded-lg border border-secondary">
                                <p className="text-sm text-muted-foreground mb-1">Checked out at</p>
                                <p className="text-2xl font-bold flex items-center gap-2">
                                    <Clock className="h-5 w-5" />
                                    {attendanceState.checkOutTime}
                                </p>
                            </div>
                        ) : (
                            <div className="p-4 bg-muted rounded-lg">
                                <p className="text-sm text-muted-foreground text-center">
                                    {attendanceState.status === 'checked_in'
                                        ? 'Ready to check out?'
                                        : 'Check in first before checking out'}
                                </p>
                            </div>
                        )}
                        <Button
                            className="w-full gap-2"
                            size="lg"
                            variant="outline"
                            onClick={handleCheckOut}
                            disabled={attendanceState.status !== 'checked_in'}
                        >
                            <LogOutIcon className="h-5 w-5" />
                            Check Out Now
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Working Hours Summary */}
            {attendanceState.checkInTime && attendanceState.checkOutTime && (
                <Card>
                    <CardHeader>
                        <CardTitle>Today's Summary</CardTitle>
                        <CardDescription>Your attendance summary for today</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid gap-4 md:grid-cols-3">
                            <div className="p-4 bg-muted rounded-lg">
                                <p className="text-sm text-muted-foreground mb-1">Check In Time</p>
                                <p className="text-lg font-semibold">{attendanceState.checkInTime}</p>
                            </div>
                            <div className="p-4 bg-muted rounded-lg">
                                <p className="text-sm text-muted-foreground mb-1">Check Out Time</p>
                                <p className="text-lg font-semibold">{attendanceState.checkOutTime}</p>
                            </div>
                            <div className="p-4 bg-primary/10 rounded-lg border border-primary/20">
                                <p className="text-sm text-muted-foreground mb-1">Total Working Hours</p>
                                <p className="text-lg font-semibold text-primary">{calculateWorkingHours()}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Instructions */}
            <Card>
                <CardHeader>
                    <CardTitle className="text-base">Instructions</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Click "Check In Now" when you arrive at work</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Click "Check Out Now" when you leave for the day</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>You can check in multiple times if you leave and return during the day</span>
                        </li>
                        <li className="flex items-start gap-2">
                            <span className="text-primary mt-0.5">•</span>
                            <span>Your attendance records are automatically saved and visible to administrators</span>
                        </li>
                    </ul>
                </CardContent>
            </Card>

            {/* Attendance History */}
            <Card>
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="flex items-center gap-2">
                                <History className="h-5 w-5" />
                                Attendance History
                            </CardTitle>
                            <CardDescription>Your attendance records for the past 7 days</CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="rounded-md border">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Date</TableHead>
                                    <TableHead>Day</TableHead>
                                    <TableHead>Check In</TableHead>
                                    <TableHead>Check Out</TableHead>
                                    <TableHead>Working Hours</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {attendanceHistory.map((record, index) => (
                                    <TableRow key={index}>
                                        <TableCell className="font-medium">
                                            {new Date(record.date).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })}
                                        </TableCell>
                                        <TableCell>{record.dayOfWeek}</TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1">
                                                <LogIn className="h-3 w-3 text-muted-foreground" />
                                                {record.checkIn}
                                            </div>
                                        </TableCell>
                                        <TableCell>
                                            <div className="flex items-center gap-1">
                                                <LogOutIcon className="h-3 w-3 text-muted-foreground" />
                                                {record.checkOut}
                                            </div>
                                        </TableCell>
                                        <TableCell className="font-semibold">{record.workingHours}</TableCell>
                                        <TableCell>
                                            {record.status === 'present' ? (
                                                <Badge className="bg-success text-success-foreground">
                                                    <CheckCircle2 className="h-3 w-3 mr-1" />
                                                    Present
                                                </Badge>
                                            ) : (
                                                <Badge variant="outline" className="text-orange-600 border-orange-600">
                                                    <Clock className="h-3 w-3 mr-1" />
                                                    Late
                                                </Badge>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <div className="mt-4 p-4 bg-muted rounded-lg">
                        <div className="grid gap-2 md:grid-cols-3 text-sm">
                            <div>
                                <p className="text-muted-foreground">Total Days</p>
                                <p className="text-lg font-semibold">{attendanceHistory.length}</p>
                            </div>
                            <div>
                                <p className="text-muted-foreground">On Time</p>
                                <p className="text-lg font-semibold text-success">
                                    {attendanceHistory.filter(r => r.status === 'present').length}
                                </p>
                            </div>
                            <div>
                                <p className="text-muted-foreground">Late Arrivals</p>
                                <p className="text-lg font-semibold text-orange-600">
                                    {attendanceHistory.filter(r => r.status === 'late').length}
                                </p>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}
