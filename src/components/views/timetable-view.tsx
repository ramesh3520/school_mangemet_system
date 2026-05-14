import * as React from 'react'
import { Calendar as CalendarIcon, Clock, MapPin, Users, Plus, Filter } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

// Sample timetable data
const timetableData = [
    {
        day: 'Monday',
        periods: [
            { time: '8:00 - 9:00', subject: 'Mathematics', teacher: 'Jennifer Lee', room: 'Room 101', grade: 'Grade 8A' },
            { time: '9:00 - 10:00', subject: 'Science', teacher: 'David Kumar', room: 'Lab 1', grade: 'Grade 8A' },
            { time: '10:00 - 11:00', subject: 'English', teacher: 'Maria Garcia', room: 'Room 102', grade: 'Grade 8A' },
            { time: '11:00 - 12:00', subject: 'History', teacher: 'Robert Smith', room: 'Room 103', grade: 'Grade 8A' },
        ],
    },
    {
        day: 'Tuesday',
        periods: [
            { time: '8:00 - 9:00', subject: 'Science', teacher: 'David Kumar', room: 'Lab 1', grade: 'Grade 8A' },
            { time: '9:00 - 10:00', subject: 'Mathematics', teacher: 'Jennifer Lee', room: 'Room 101', grade: 'Grade 8A' },
            { time: '10:00 - 11:00', subject: 'Physical Education', teacher: 'James Wilson', room: 'Gym', grade: 'Grade 8A' },
            { time: '11:00 - 12:00', subject: 'English', teacher: 'Maria Garcia', room: 'Room 102', grade: 'Grade 8A' },
        ],
    },
    {
        day: 'Wednesday',
        periods: [
            { time: '8:00 - 9:00', subject: 'English', teacher: 'Maria Garcia', room: 'Room 102', grade: 'Grade 8A' },
            { time: '9:00 - 10:00', subject: 'Mathematics', teacher: 'Jennifer Lee', room: 'Room 101', grade: 'Grade 8A' },
            { time: '10:00 - 11:00', subject: 'Science', teacher: 'David Kumar', room: 'Lab 1', grade: 'Grade 8A' },
            { time: '11:00 - 12:00', subject: 'Art', teacher: 'Lisa Anderson', room: 'Art Room', grade: 'Grade 8A' },
        ],
    },
]

const subjectColors: Record<string, string> = {
    Mathematics: 'bg-blue-500',
    Science: 'bg-green-500',
    English: 'bg-purple-500',
    History: 'bg-orange-500',
    'Physical Education': 'bg-red-500',
    Art: 'bg-pink-500',
}

export function TimetableView() {
    const [selectedGrade, setSelectedGrade] = React.useState('Grade 8A')
    const [selectedDay, setSelectedDay] = React.useState('all')

    const filteredDays = selectedDay === 'all'
        ? timetableData
        : timetableData.filter(d => d.day === selectedDay)

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-foreground">Timetable Management</h1>
                    <p className="text-muted-foreground">
                        View and manage class schedules and timetables
                    </p>
                </div>
                <Button className="gap-2">
                    <Plus className="h-4 w-4" />
                    Create Timetable
                </Button>
            </div>

            {/* Filters */}
            <Card>
                <CardContent className="pt-6">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Select value={selectedGrade} onValueChange={setSelectedGrade}>
                            <SelectTrigger className="w-full sm:w-[200px]">
                                <Users className="h-4 w-4 mr-2" />
                                <SelectValue placeholder="Select grade" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Grade 8A">Grade 8A</SelectItem>
                                <SelectItem value="Grade 8B">Grade 8B</SelectItem>
                                <SelectItem value="Grade 9A">Grade 9A</SelectItem>
                                <SelectItem value="Grade 10A">Grade 10A</SelectItem>
                            </SelectContent>
                        </Select>
                        <Select value={selectedDay} onValueChange={setSelectedDay}>
                            <SelectTrigger className="w-full sm:w-[200px]">
                                <Filter className="h-4 w-4 mr-2" />
                                <SelectValue placeholder="Filter by day" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Days</SelectItem>
                                <SelectItem value="Monday">Monday</SelectItem>
                                <SelectItem value="Tuesday">Tuesday</SelectItem>
                                <SelectItem value="Wednesday">Wednesday</SelectItem>
                                <SelectItem value="Thursday">Thursday</SelectItem>
                                <SelectItem value="Friday">Friday</SelectItem>
                            </SelectContent>
                        </Select>
                        <Button variant="outline" className="gap-2">
                            <CalendarIcon className="h-4 w-4" />
                            Export Schedule
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Timetable Grid */}
            <div className="space-y-4">
                {filteredDays.map((daySchedule) => (
                    <Card key={daySchedule.day}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CalendarIcon className="h-5 w-5 text-primary" />
                                {daySchedule.day}
                            </CardTitle>
                            <CardDescription>{selectedGrade}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                                {daySchedule.periods.map((period, index) => (
                                    <div
                                        key={index}
                                        className="relative overflow-hidden rounded-lg border bg-card p-4 hover:shadow-md transition-shadow"
                                    >
                                        <div className={`absolute top-0 left-0 w-1 h-full ${subjectColors[period.subject] || 'bg-gray-500'}`} />
                                        <div className="pl-2">
                                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                                                <Clock className="h-3 w-3" />
                                                <span>{period.time}</span>
                                            </div>
                                            <h4 className="font-semibold text-foreground mb-1">{period.subject}</h4>
                                            <p className="text-sm text-muted-foreground mb-2">{period.teacher}</p>
                                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                                <MapPin className="h-3 w-3" />
                                                <span>{period.room}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {filteredDays.length === 0 && (
                <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                        <CalendarIcon className="h-12 w-12 text-muted-foreground mb-4" />
                        <h3 className="text-lg font-semibold mb-2">No timetable found</h3>
                        <p className="text-sm text-muted-foreground mb-4">
                            Create a timetable for this grade to get started
                        </p>
                        <Button>Create Timetable</Button>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}
