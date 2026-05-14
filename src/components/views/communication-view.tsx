import * as React from 'react'
import { MessageSquare, Send, Users, Mail, Bell, Plus } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

// Sample data
const recentMessages = [
    {
        id: 1,
        type: 'SMS',
        recipient: 'Grade 8 Parents',
        message: 'Parent-teacher meeting scheduled for Feb 15, 2026',
        sentBy: 'Admin',
        date: '2026-02-07',
        status: 'delivered',
        count: 45,
    },
    {
        id: 2,
        type: 'Email',
        recipient: 'All Staff',
        message: 'Staff meeting tomorrow at 10 AM in conference room',
        sentBy: 'Principal',
        date: '2026-02-06',
        status: 'delivered',
        count: 52,
    },
    {
        id: 3,
        type: 'Announcement',
        recipient: 'All Students',
        message: 'School will remain closed on Feb 10 for national holiday',
        sentBy: 'Admin',
        date: '2026-02-05',
        status: 'published',
        count: 1247,
    },
]

const announcements = [
    {
        id: 1,
        title: 'Annual Sports Day',
        content: 'Annual sports day will be held on March 15, 2026. All students are required to participate.',
        author: 'Sports Coordinator',
        date: '2026-02-05',
        category: 'Event',
    },
    {
        id: 2,
        title: 'Exam Schedule Released',
        content: 'Final examination schedule for this semester has been published. Check the examination section.',
        author: 'Academic Head',
        date: '2026-02-03',
        category: 'Academic',
    },
]

export function CommunicationView() {
    const [messageType, setMessageType] = React.useState('sms')
    const [recipient, setRecipient] = React.useState('grade')

    const getTypeBadge = (type: string) => {
        switch (type) {
            case 'SMS':
                return <Badge className="bg-primary text-primary-foreground">SMS</Badge>
            case 'Email':
                return <Badge className="bg-chart-2 text-white">Email</Badge>
            case 'Announcement':
                return <Badge className="bg-warning text-warning-foreground">Announcement</Badge>
            default:
                return <Badge variant="outline">{type}</Badge>
        }
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold text-foreground">Communication Hub</h1>
                    <p className="text-muted-foreground">
                        Send messages, emails, and announcements to students and parents
                    </p>
                </div>
            </div>

            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            SMS Credits
                        </CardTitle>
                        <MessageSquare className="h-4 w-4 text-primary" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">2,340</div>
                        <p className="text-xs text-muted-foreground mt-1">Renews in 15 days</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Messages Sent
                        </CardTitle>
                        <Send className="h-4 w-4 text-success" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1,245</div>
                        <p className="text-xs text-muted-foreground mt-1">This month</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Active Announcements
                        </CardTitle>
                        <Bell className="h-4 w-4 text-warning" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">{announcements.length}</div>
                        <p className="text-xs text-muted-foreground mt-1">Currently published</p>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            Delivery Rate
                        </CardTitle>
                        <Mail className="h-4 w-4 text-chart-5" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">98.5%</div>
                        <p className="text-xs text-muted-foreground mt-1">Last 30 days</p>
                    </CardContent>
                </Card>
            </div>

            <Tabs defaultValue="compose" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="compose">Compose Message</TabsTrigger>
                    <TabsTrigger value="history">Message History</TabsTrigger>
                    <TabsTrigger value="announcements">Announcements</TabsTrigger>
                </TabsList>

                <TabsContent value="compose" className="space-y-4">
                    <Card>
                        <CardHeader>
                            <CardTitle>Compose New Message</CardTitle>
                            <CardDescription>Send SMS, email, or create announcements</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Message Type</label>
                                    <Select value={messageType} onValueChange={setMessageType}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="sms">SMS</SelectItem>
                                            <SelectItem value="email">Email</SelectItem>
                                            <SelectItem value="announcement">Announcement</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium">Recipients</label>
                                    <Select value={recipient} onValueChange={setRecipient}>
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="grade">Specific Grade</SelectItem>
                                            <SelectItem value="all-students">All Students</SelectItem>
                                            <SelectItem value="all-parents">All Parents</SelectItem>
                                            <SelectItem value="all-staff">All Staff</SelectItem>
                                            <SelectItem value="custom">Custom Selection</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Message</label>
                                <Textarea
                                    placeholder="Type your message here..."
                                    className="min-h-[150px]"
                                />
                                <p className="text-xs text-muted-foreground">
                                    {messageType === 'sms' ? '160 characters remaining' : 'No character limit'}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline">Save as Draft</Button>
                                <Button className="gap-2">
                                    <Send className="h-4 w-4" />
                                    Send Message
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                <TabsContent value="history" className="space-y-4">
                    <div className="space-y-3">
                        {recentMessages.map((msg) => (
                            <Card key={msg.id}>
                                <CardContent className="pt-6">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                {getTypeBadge(msg.type)}
                                                <span className="text-sm text-muted-foreground">
                                                    to {msg.recipient} ({msg.count} recipients)
                                                </span>
                                            </div>
                                            <p className="text-sm mb-2">{msg.message}</p>
                                            <div className="flex items-center gap-4 text-xs text-muted-foreground">
                                                <span>Sent by: {msg.sentBy}</span>
                                                <span>•</span>
                                                <span>{msg.date}</span>
                                                <span>•</span>
                                                <Badge variant="outline" className="text-xs">
                                                    {msg.status}
                                                </Badge>
                                            </div>
                                        </div>
                                        <Button variant="ghost" size="sm">
                                            View Details
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>

                <TabsContent value="announcements" className="space-y-4">
                    <div className="flex justify-end mb-4">
                        <Button className="gap-2">
                            <Plus className="h-4 w-4" />
                            New Announcement
                        </Button>
                    </div>
                    <div className="space-y-4">
                        {announcements.map((announcement) => (
                            <Card key={announcement.id}>
                                <CardHeader>
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <CardTitle>{announcement.title}</CardTitle>
                                            <CardDescription>
                                                Posted by {announcement.author} on {announcement.date}
                                            </CardDescription>
                                        </div>
                                        <Badge>{announcement.category}</Badge>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm text-muted-foreground mb-4">{announcement.content}</p>
                                    <div className="flex gap-2">
                                        <Button variant="outline" size="sm">
                                            Edit
                                        </Button>
                                        <Button variant="outline" size="sm">
                                            Unpublish
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    )
}
