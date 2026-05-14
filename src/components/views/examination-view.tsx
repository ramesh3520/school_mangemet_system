import { FileText, Calendar, Download, Plus, TrendingUp, Award } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'

// Sample examination data
const upcomingExams = [
    {
        id: 1,
        subject: 'Mathematics',
        grade: 'Grade 8',
        date: '2026-02-20',
        time: '9:00 AM - 11:00 AM',
        totalMarks: 100,
        status: 'scheduled',
    },
    {
        id: 2,
        subject: 'Science',
        grade: 'Grade 8',
        date: '2026-02-22',
        time: '9:00 AM - 11:00 AM',
        totalMarks: 100,
        status: 'scheduled',
    },
    {
        id: 3,
        subject: 'English',
        grade: 'Grade 8',
        date: '2026-02-25',
        time: '9:00 AM - 11:00 AM',
        totalMarks: 100,
        status: 'scheduled',
    },
]

const recentResults = [
    {
        id: 1,
        subject: 'Mathematics',
        grade: 'Grade 8',
        date: '2026-01-15',
        averageScore: 78,
        totalStudents: 45,
        passRate: 88,
    },
    {
        id: 2,
        subject: 'Science',
        grade: 'Grade 8',
        date: '2026-01-18',
        averageScore: 82,
        totalStudents: 45,
        passRate: 92,
    },
    {
        id: 3,
        subject: 'English',
        grade: 'Grade 8',
        date: '2026-01-20',
        averageScore: 75,
        totalStudents: 45,
        passRate: 85,
    },
]

export function ExaminationView() {
    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-foreground">Examination Management</h1>
                    <p className="text-muted-foreground">
                        Schedule exams, enter marks, and generate report cards
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2">
                        <Download className="h-4 w-4" />
                        Export Results
                    </Button>
                    <Button className="gap-2">
                        <Plus className="h-4 w-4" />
                        Schedule Exam
                    </Button>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Upcoming Exams
                        </CardTitle>
                        <Calendar className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{upcomingExams.length}</div>
                        <p className="text-xs text-muted-foreground mt-1">This month</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Average Score
                        </CardTitle>
                        <TrendingUp className="h-4 w-4 text-success" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">78.3%</div>
                        <p className="text-xs text-muted-foreground mt-1">+5% from last term</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Pass Rate
                        </CardTitle>
                        <Award className="h-4 w-4 text-warning" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">88.3%</div>
                        <p className="text-xs text-muted-foreground mt-1">+3% from last term</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Report Cards
                        </CardTitle>
                        <FileText className="h-4 w-4 text-chart-5" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">245</div>
                        <p className="text-xs text-muted-foreground mt-1">Generated this term</p>
                    </CardContent>
                </Card>
            </div>

            {/* Tabs */}
            <Tabs defaultValue="upcoming" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="upcoming">Upcoming Exams</TabsTrigger>
                    <TabsTrigger value="results">Recent Results</TabsTrigger>
                    <TabsTrigger value="reports">Report Cards</TabsTrigger>
                </TabsList>

                <TabsContent value="upcoming" className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {upcomingExams.map((exam) => (
                            <Card key={exam.id} className="hover:shadow-lg transition-shadow">
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <CardTitle className="text-lg">{exam.subject}</CardTitle>
                                            <CardDescription>{exam.grade}</CardDescription>
                                        </div>
                                        <Badge className="bg-primary text-primary-foreground">
                                            {exam.status}
                                        </Badge>
                                    </div>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex items-center gap-2 text-sm">
                                        <Calendar className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-muted-foreground">{exam.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm">
                                        <FileText className="h-4 w-4 text-muted-foreground" />
                                        <span className="text-muted-foreground">{exam.time}</span>
                                    </div>
                                    <div className="pt-2 border-t">
                                        <p className="text-sm text-muted-foreground">
                                            Total Marks: <span className="font-medium text-foreground">{exam.totalMarks}</span>
                                        </p>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm" className="flex-1">
                                            Edit
                                        </Button>
                                        <Button size="sm" className="flex-1">
                                            Enter Marks
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="results" className="space-y-4">
                    <div className="grid gap-4">
                        {recentResults.map((result) => (
                            <Card key={result.id}>
                                <CardHeader>
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <CardTitle>{result.subject}</CardTitle>
                                            <CardDescription>
                                                {result.grade} • {result.date} • {result.totalStudents} students
                                            </CardDescription>
                                        </div>
                                        <Button variant="outline" size="sm">
                                            View Details
                                        </Button>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-muted-foreground">Average Score</span>
                                                <span className="font-medium">{result.averageScore}%</span>
                                            </div>
                                            <Progress value={result.averageScore} className="h-2" />
                                        </div>
                                        <div className="space-y-2">
                                            <div className="flex items-center justify-between text-sm">
                                                <span className="text-muted-foreground">Pass Rate</span>
                                                <span className="font-medium">{result.passRate}%</span>
                                            </div>
                                            <Progress value={result.passRate} className="h-2" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="reports" className="space-y-4">
                    <Card>
                        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
                            <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                            <h3 className="text-lg font-semibold mb-2">Generate Report Cards</h3>
                            <p className="text-sm text-muted-foreground mb-4 max-w-md">
                                Create comprehensive report cards for students with exam results, attendance, and teacher remarks
                            </p>
                            <Button>Generate Report Cards</Button>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}
