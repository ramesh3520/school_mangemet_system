import * as React from 'react'
import {
  GraduationCap, Users, Calendar, DollarSign, Settings,
  LayoutDashboard, ChevronDown, List, Receipt, Wallet,
  Building2, CreditCard, ClipboardCheck, LogOut,
  MessageSquare, BookOpen, Clock, ChevronRight, BadgeCheck,
  Shield,
} from 'lucide-react'
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton,
  SidebarMenuItem, SidebarMenuSub, SidebarMenuSubButton,
  SidebarMenuSubItem, SidebarFooter,
} from '@/components/ui/sidebar'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { cn } from '@/lib/utils'
import type { UserRole, ViewType } from '@/types/dashboard'

interface NavItem {
  title: string
  icon: React.ElementType
  view?: ViewType
  items?: { title: string; view: ViewType; icon?: React.ElementType }[]
  badge?: string
}

const superAdminNav: NavItem[] = [
  { title: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' },
  { title: 'Manage Schools', icon: Building2, view: 'school_onboarding' },
  { title: 'Subscriptions', icon: CreditCard, view: 'subscription' },
]

const schoolAdminNav: NavItem[] = [
  { title: 'Dashboard', icon: LayoutDashboard, view: 'dashboard' },
  {
    title: 'Students',
    icon: GraduationCap,
    items: [
      { title: 'All Students', view: 'all_students', icon: List },
    ],
  },
  {
    title: 'Staff',
    icon: Users,
    items: [
      { title: 'All Staff', view: 'all_staff', icon: List },
      { title: 'Attendance', view: 'staff_attendance', icon: ClipboardCheck },
    ],
  },
  {
    title: 'Finance',
    icon: DollarSign,
    items: [
      { title: 'Invoices', view: 'finance_invoices', icon: Receipt },
      { title: 'Expenses', view: 'finance_expenses', icon: Wallet },
    ],
  },
  { title: 'Timetable', icon: Calendar, view: 'timetable' },
  { title: 'Examination', icon: BookOpen, view: 'examination' },
  { title: 'Communication', icon: MessageSquare, view: 'communication' },
  { title: 'Settings', icon: Settings, view: 'settings' },
]

const teacherNav: NavItem[] = [
  { title: 'My Timetable', icon: Calendar, view: 'my_classes' },
  { title: 'Mark Attendance', icon: ClipboardCheck, view: 'mark_attendance' },
  { title: 'My Attendance', icon: Clock, view: 'my_attendance' },
]

const getNavItems = (role: UserRole): NavItem[] => {
  switch (role) {
    case 'super_admin': return superAdminNav
    case 'school_admin': return schoolAdminNav
    case 'teacher': return teacherNav
    default: return []
  }
}

const roleConfig = {
  super_admin:  { label: 'Super Admin', color: '#f59e0b', bg: 'rgba(245,158,11,0.15)', icon: Shield },
  school_admin: { label: 'School Admin', color: '#818cf8', bg: 'rgba(129,140,248,0.15)', icon: BadgeCheck },
  teacher:      { label: 'Teacher', color: '#10b981', bg: 'rgba(16,185,129,0.15)', icon: GraduationCap },
}

interface AppSidebarProps {
  currentView: ViewType
  userRole: UserRole
  onNavigate: (view: ViewType) => void
  onLogout: () => void
}

export function AppSidebar({ currentView, userRole, onNavigate, onLogout }: AppSidebarProps) {
  const navItems = getNavItems(userRole)
  const role = roleConfig[userRole] || roleConfig.school_admin
  const RoleIcon = role.icon

  const isViewActive = (item: NavItem): boolean => {
    if (item.view) return currentView === item.view
    if (item.items) return item.items.some((sub) => sub.view === currentView)
    return false
  }

  return (
    <Sidebar className="border-r-0">
      {/* ── Logo / Brand ── */}
      <SidebarHeader className="px-4 pt-5 pb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl shadow-lg"
              style={{ background: 'linear-gradient(135deg, #4f46e5, #818cf8)' }}>
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-400 border-2 border-[#1e1b4b] rounded-full" />
          </div>
          <div>
            <span className="text-sm font-bold text-sidebar-foreground tracking-tight">EduSaaS</span>
            <div className="text-[10px] text-sidebar-foreground/50 font-medium">School Management</div>
          </div>
        </div>

        {/* Role badge */}
        <div className="mt-4 flex items-center gap-2 px-3 py-2 rounded-xl"
          style={{ background: role.bg, border: `1px solid ${role.color}22` }}>
          <RoleIcon className="h-3.5 w-3.5 flex-shrink-0" style={{ color: role.color }} />
          <span className="text-xs font-semibold" style={{ color: role.color }}>{role.label}</span>
        </div>
      </SidebarHeader>

      {/* ── Navigation ── */}
      <SidebarContent className="px-3 pb-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-[10px] font-semibold uppercase tracking-widest text-sidebar-foreground/35 px-2 mb-1">
            Navigation
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-0.5">
              {navItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  {item.items ? (
                    <Collapsible defaultOpen={item.items.some((sub) => sub.view === currentView)}>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuButton
                          className={cn(
                            'w-full justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                            'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent',
                            isViewActive(item) && 'text-sidebar-foreground bg-sidebar-accent'
                          )}
                        >
                          <span className="flex items-center gap-2.5">
                            <item.icon className="h-4 w-4 flex-shrink-0" />
                            <span>{item.title}</span>
                          </span>
                          <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 [[data-state=open]>svg]:rotate-180 opacity-50" />
                        </SidebarMenuButton>
                      </CollapsibleTrigger>
                      <CollapsibleContent>
                        <SidebarMenuSub className="ml-4 mt-0.5 border-l border-sidebar-border pl-3 space-y-0.5">
                          {item.items.map((subItem) => {
                            const isActive = currentView === subItem.view
                            return (
                              <SidebarMenuSubItem key={subItem.title}>
                                <SidebarMenuSubButton
                                  onClick={() => onNavigate(subItem.view)}
                                  isActive={isActive}
                                  className={cn(
                                    'cursor-pointer rounded-lg px-2.5 py-2 text-xs font-medium transition-all duration-200',
                                    'text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent',
                                    isActive && 'text-sidebar-primary bg-sidebar-accent font-semibold'
                                  )}
                                >
                                  {subItem.icon && <subItem.icon className="h-3.5 w-3.5 flex-shrink-0" />}
                                  <span>{subItem.title}</span>
                                  {isActive && <ChevronRight className="h-3 w-3 ml-auto opacity-60" />}
                                </SidebarMenuSubButton>
                              </SidebarMenuSubItem>
                            )
                          })}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </Collapsible>
                  ) : (
                    <SidebarMenuButton
                      onClick={() => item.view && onNavigate(item.view)}
                      isActive={currentView === item.view}
                      className={cn(
                        'cursor-pointer rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200',
                        'text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent',
                        currentView === item.view && [
                          'text-white font-semibold',
                          'bg-gradient-to-r from-[#4f46e5] to-[#818cf8]',
                          'shadow-lg shadow-indigo-900/30',
                        ]
                      )}
                    >
                      <item.icon className="h-4 w-4 flex-shrink-0" />
                      <span>{item.title}</span>
                      {item.badge && (
                        <span className="ml-auto bg-rose-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </SidebarMenuButton>
                  )}
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      {/* ── Footer / User ── */}
      <SidebarFooter className="px-3 pb-4">
        <div className="border-t border-sidebar-border pt-3">
          <div className="flex items-center gap-2.5 px-2 py-2 mb-2 rounded-xl hover:bg-sidebar-accent transition-colors">
            <div className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #4f46e5, #818cf8)' }}>
              SA
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-sidebar-foreground truncate">School Admin</p>
              <p className="text-[10px] text-sidebar-foreground/50 truncate">admin@school.edu</p>
            </div>
          </div>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-sidebar-foreground/60 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200"
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </button>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
