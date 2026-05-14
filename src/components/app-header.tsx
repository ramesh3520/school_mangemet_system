
import * as React from "react"
import {
  Search,
  Bell,
  ChevronDown,
  Building,
  ChevronRight,
  Home,
  Menu,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { cn } from "@/lib/utils"

interface School {
  id: string
  name: string
  plan: string
}

interface User {
  name: string
  email: string
  role: "super_admin" | "school_admin" | "teacher"
  avatar?: string
}

interface AppHeaderProps {
  breadcrumbs?: { label: string; href?: string }[]
  currentSchool?: School
  schools?: School[]
  user?: User
  onSchoolChange?: (school: School) => void
  onSearch?: (query: string) => void
  notificationCount?: number
}

const defaultSchools: School[] = [
  { id: "1", name: "Greenwood Academy", plan: "Enterprise" },
  { id: "2", name: "Sunrise Public School", plan: "Pro" },
  { id: "3", name: "St. Mary's High School", plan: "Basic" },
]

const defaultUser: User = {
  name: "John Smith",
  email: "john.smith@school.edu",
  role: "school_admin",
}

export function AppHeader({
  breadcrumbs = [{ label: "Home", href: "/" }],
  currentSchool = defaultSchools[0],
  schools = defaultSchools,
  user = defaultUser,
  onSchoolChange,
  onSearch,
  notificationCount = 3,
}: AppHeaderProps) {
  const [searchQuery, setSearchQuery] = React.useState("")

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onSearch?.(searchQuery)
  }

  const getRoleBadge = (role: User["role"]) => {
    const roleConfig = {
      super_admin:  { label: "Super Admin" },
      school_admin: { label: "School Admin" },
      teacher:      { label: "Teacher" },
    }
    return roleConfig[role]
  }

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b border-border bg-card/90 backdrop-blur-md px-4 md:px-6">
      <SidebarTrigger className="md:hidden">
        <Menu className="h-5 w-5" />
      </SidebarTrigger>

      {/* Breadcrumbs */}
      <nav className="hidden md:flex items-center gap-1.5 text-muted-foreground">
        <Home className="h-3.5 w-3.5" />
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={crumb.label}>
            <ChevronRight className="h-3 w-3 opacity-40" />
            <span
              className={cn(
                "text-xs transition-colors",
                index === breadcrumbs.length - 1
                  ? "text-foreground font-semibold"
                  : "hover:text-foreground cursor-pointer"
              )}
            >
              {crumb.label}
            </span>
          </React.Fragment>
        ))}
      </nav>

      <div className="ml-auto flex items-center gap-2">
        {/* Global Search */}
        <form onSubmit={handleSearch} className="hidden lg:block">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search students, staff…"
              className="w-60 pl-8 h-8 text-sm bg-muted/60 border-border"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </form>

        {/* School Switcher */}
        {(user?.role === "super_admin" || user?.role === "school_admin") && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-8 gap-1.5 text-xs bg-muted/40 border-border hidden sm:flex">
                <Building className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="max-w-28 truncate font-medium">{currentSchool.name}</span>
                <ChevronDown className="h-3 w-3 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-64">
              <DropdownMenuLabel className="text-xs text-muted-foreground">Switch School</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {schools.map((school) => (
                <DropdownMenuItem
                  key={school.id}
                  onClick={() => onSchoolChange?.(school)}
                  className="flex items-center justify-between text-sm"
                >
                  <span>{school.name}</span>
                  <Badge variant="secondary" className="text-[10px]">{school.plan}</Badge>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative h-8 w-8 text-muted-foreground hover:text-foreground">
          <Bell className="h-4 w-4" />
          {notificationCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
              {notificationCount > 9 ? "9+" : notificationCount}
            </span>
          )}
          <span className="sr-only">Notifications</span>
        </Button>

        {/* User Profile */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 gap-2 px-1.5 rounded-xl hover:bg-muted">
              <Avatar className="h-7 w-7">
                <AvatarImage src={user?.avatar || ""} alt={user?.name || "User"} />
                <AvatarFallback
                  className="text-[10px] font-bold text-white"
                  style={{ background: "linear-gradient(135deg, #4f46e5, #818cf8)" }}
                >
                  {(user?.name || "U").split(" ").map((n: string) => n[0]).join("").slice(0, 2)}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:flex flex-col items-start">
                <span className="text-xs font-semibold text-foreground leading-none">{user?.name || "User"}</span>
                <span className="text-[10px] text-muted-foreground mt-0.5">{user?.role ? getRoleBadge(user.role).label : ""}</span>
              </div>
              <ChevronDown className="h-3.5 w-3.5 hidden md:block text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            <DropdownMenuLabel>
              <div className="flex flex-col space-y-0.5">
                <p className="text-sm font-semibold">{user?.name || "User"}</p>
                <p className="text-xs text-muted-foreground">{user?.email || ""}</p>
              </div>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-xs">Profile Settings</DropdownMenuItem>
            <DropdownMenuItem className="text-xs">Preferences</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-xs text-destructive focus:text-destructive">Sign Out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
