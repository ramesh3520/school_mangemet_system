import * as React from 'react'
import { useNavigate } from 'react-router-dom'

import { Settings } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@components/ui/card'
import { SuperAdminDashboard } from '@dashboards/super-admin-dashboard'
import { SchoolAdminDashboard } from '@dashboards/school-admin-dashboard'
import { TeacherDashboard } from '@dashboards/teacher-dashboard'
import { SidebarInset, SidebarProvider } from '@components/ui/sidebar'
import { AppSidebar } from '@components/app-sidebar'
import { AppHeader } from '@components/app-header'
import { useAuth } from '@contexts/AuthContext'
import { SchoolOnboardingView } from '@components/views/school-onboarding-view'
import { SubscriptionView } from '@components/views/subscription-view'
import { AllStudentsView } from '@components/views/all-students-view'
import { AllStaffView } from '@components/views/all-staff-view'
import { StaffAttendanceView } from '@components/views/staff-attendance-view'
import { MyAttendanceView } from '@components/views/my-attendance-view'
import { FinanceView } from '@components/views/finance-view'
import { TimetableView } from '@components/views/timetable-view'
import { ExaminationView } from '@components/views/examination-view'
import { CommunicationView } from '@components/views/communication-view'
import type { UserRole, ViewType } from '@/types/dashboard'

// Placeholder Module for future implementations
function PlaceholderModule({ title, description }: { title: string; description: string }) {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
                <p className="text-muted-foreground">{description}</p>
            </div>
            <Card>
                <CardContent className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <Settings className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">This module is coming soon</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

// Settings Module (placeholder)
function SettingsModule() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-semibold text-foreground">Settings</h1>
                <p className="text-muted-foreground">Manage your school and account settings</p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle>General Settings</CardTitle>
                    <CardDescription>Configure your school preferences</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center justify-center py-12">
                    <div className="text-center">
                        <Settings className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">Settings module coming soon</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    )
}

// Map views to breadcrumbs
const getBreadcrumbs = (view: ViewType): { label: string; href?: string }[] => {
    const breadcrumbMap: Record<ViewType, { label: string; href?: string }[]> = {
        dashboard: [{ label: 'Dashboard' }],
        school_onboarding: [{ label: 'Manage Schools' }],
        subscription: [{ label: 'Subscriptions' }],
        add_student: [{ label: 'Students' }, { label: 'Add Student' }],
        all_students: [{ label: 'Students' }, { label: 'All Students' }],
        promote_students: [{ label: 'Students' }, { label: 'Promote' }],
        add_teacher: [{ label: 'Staff' }, { label: 'Add Staff' }],
        all_staff: [{ label: 'Staff' }, { label: 'All Staff' }],
        staff_attendance: [{ label: 'Staff' }, { label: 'Attendance' }],
        finance_invoices: [{ label: 'Finance' }, { label: 'Invoices' }],
        finance_expenses: [{ label: 'Finance' }, { label: 'Expenses' }],
        timetable: [{ label: 'Timetable' }],
        examination: [{ label: 'Examination' }],
        transport: [{ label: 'Transport' }],
        communication: [{ label: 'Communication' }],
        library: [{ label: 'Library' }],
        hostel: [{ label: 'Hostel' }],
        calendar: [{ label: 'Academic Calendar' }],
        reports: [{ label: 'Reports & Analytics' }],
        parent_portal: [{ label: 'Parent Portal' }],
        my_classes: [{ label: 'My Timetable' }],
        mark_attendance: [{ label: 'Mark Attendance' }],
        my_attendance: [{ label: 'My Attendance' }],
        profile: [{ label: 'Profile' }],
        notifications: [{ label: 'Notifications' }],
        settings: [{ label: 'Settings' }],
    }
    return breadcrumbMap[view] || [{ label: 'Dashboard' }]
}

// Get default view for each role
const getDefaultView = (role: UserRole): ViewType => {
    switch (role) {
        case 'super_admin':
            return 'school_onboarding'
        case 'school_admin':
            return 'dashboard'
        case 'teacher':
            return 'my_classes'
    }
}

export default function DashboardPage() {
    const { userRole, user, logout } = useAuth()
    const navigate = useNavigate()
    const [currentView, setCurrentView] = React.useState<ViewType>(
        getDefaultView(userRole as UserRole)
    )

    // Handle logout
    const handleLogout = () => {
        logout()
        navigate('/')
    }

    // Handle navigation
    const handleNavigate = (view: ViewType) => {
        setCurrentView(view)
    }

    // Render content based on view and role
    const renderContent = () => {
        // Dashboard view based on role
        if (currentView === 'dashboard') {
            switch (userRole) {
                case 'super_admin':
                    return <SuperAdminDashboard />
                case 'school_admin':
                    return <SchoolAdminDashboard />
                case 'teacher':
                    return <TeacherDashboard />
                default:
                    return <SchoolAdminDashboard />
            }
        }

        // Super Admin Views
        if (currentView === 'school_onboarding') {
            return <SchoolOnboardingView />
        }
        if (currentView === 'subscription') {
            return <SubscriptionView />
        }

        // School Admin Views - Students
        if (currentView === 'all_students') {
            return <AllStudentsView />
        }

        // School Admin Views - Staff
        if (currentView === 'add_teacher' || currentView === 'all_staff') {
            return <AllStaffView />
        }
        if (currentView === 'staff_attendance') {
            return <StaffAttendanceView />
        }

        // School Admin Views - Finance
        if (currentView === 'finance_invoices' || currentView === 'finance_expenses') {
            return <FinanceView />
        }

        // School Admin Views - Timetable
        if (currentView === 'timetable') {
            return <TimetableView />
        }

        // School Admin Views - Examination
        if (currentView === 'examination') {
            return <ExaminationView />
        }

        // School Admin Views - Communication
        if (currentView === 'communication') {
            return <CommunicationView />
        }
        if (currentView === 'my_attendance') {
            return <MyAttendanceView />
        }
        // Placeholder for remaining modules
        if (currentView === 'transport') {
            return <PlaceholderModule title="Transport Management" description="Track buses, routes, and student transportation" />
        }
        if (currentView === 'library') {
            return <PlaceholderModule title="Library Management" description="Manage books, issue/return tracking, and library inventory" />
        }
        if (currentView === 'hostel') {
            return <PlaceholderModule title="Hostel Management" description="Manage hostel rooms, students, and facilities" />
        }
        if (currentView === 'calendar') {
            return <PlaceholderModule title="Academic Calendar" description="View and manage academic events and holidays" />
        }
        if (currentView === 'reports') {
            return <PlaceholderModule title="Reports & Analytics" description="Generate comprehensive reports and analytics" />
        }
        if (currentView === 'parent_portal') {
            return <PlaceholderModule title="Parent Portal" description="Parent access to student information and communication" />
        }

        // Settings
        if (currentView === 'settings') {
            return <SettingsModule />
        }

        return <SchoolAdminDashboard />
    }

    if (!userRole || !user) {
        return null
    }

    return (
        <div className="min-h-screen bg-background">
            <SidebarProvider>
                <AppSidebar
                    currentView={currentView}
                    userRole={userRole as UserRole}
                    onNavigate={handleNavigate}
                    onLogout={handleLogout}
                />
                <SidebarInset>
                    <AppHeader
                        breadcrumbs={getBreadcrumbs(currentView)}
                        user={user}
                        notificationCount={userRole === 'super_admin' ? 5 : 3}
                    />
                    <main className="flex-1 p-4 md:p-6">{renderContent()}</main>
                </SidebarInset>
            </SidebarProvider>
        </div>
    )
}
