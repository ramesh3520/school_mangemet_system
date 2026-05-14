import * as React from "react"
import { Building2, Shield, School, GraduationCap, Eye, EyeOff, Loader2, ArrowLeft, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import {
Dialog,
DialogContent,
DialogDescription,
DialogHeader,
DialogTitle,
} from "@/components/ui/dialog"

type UserRole = "super_admin" | "school_admin" | "teacher"

interface LoginScreenProps {
onLogin: (role: UserRole) => void
}

const demoAccounts = [
{
  role: "super_admin" as const,
  icon: Shield,
  title: "Super Admin",
  email: "admin@edusaas.com",
  color: "bg-chart-5",
},
{
  role: "school_admin" as const,
  icon: School,
  title: "School Admin",
  email: "principal@school.edu",
  color: "bg-primary",
},
{
  role: "teacher" as const,
  icon: GraduationCap,
  title: "Teacher",
  email: "teacher@school.edu",
  color: "bg-chart-2",
},
]

export function LoginScreen({ onLogin }: LoginScreenProps) {
const [email, setEmail] = React.useState("")
const [password, setPassword] = React.useState("")
const [showPassword, setShowPassword] = React.useState(false)
const [rememberMe, setRememberMe] = React.useState(false)
const [isLoading, setIsLoading] = React.useState(false)
const [error, setError] = React.useState("")
const [showForgotPassword, setShowForgotPassword] = React.useState(false)
const [resetEmail, setResetEmail] = React.useState("")
const [resetSent, setResetSent] = React.useState(false)
const [resetLoading, setResetLoading] = React.useState(false)

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault()
  setError("")
  setIsLoading(true)

  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1000))

  // Check demo credentials
  const demoAccount = demoAccounts.find(acc => acc.email === email.toLowerCase())
  if (demoAccount && password === "demo123") {
    onLogin(demoAccount.role)
  } else {
    setError("Invalid email or password. Try a demo account below.")
  }
  setIsLoading(false)
}

const handleDemoLogin = (role: UserRole) => {
  const account = demoAccounts.find(acc => acc.role === role)
  if (account) {
    setEmail(account.email)
    setPassword("demo123")
    // Trigger login after a brief delay to show the filled form
    setTimeout(() => onLogin(role), 300)
  }
}

const handleForgotPassword = async (e: React.FormEvent) => {
  e.preventDefault()
  setResetLoading(true)
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 1500))
  setResetLoading(false)
  setResetSent(true)
}

const closeForgotPassword = () => {
  setShowForgotPassword(false)
  // Reset state after dialog closes
  setTimeout(() => {
    setResetEmail("")
    setResetSent(false)
  }, 200)
}

return (
  <div className="min-h-screen bg-background flex">
    {/* Left Panel - Branding */}
    <div className="hidden lg:flex lg:w-1/2 bg-primary relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="relative z-10 flex flex-col justify-between p-12 text-primary-foreground">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
              <Building2 className="h-5 w-5" />
            </div>
            <span className="text-xl font-bold">EduSaaS</span>
          </div>
        </div>

        <div className="space-y-6">
          <h1 className="text-4xl font-bold leading-tight text-balance">
            Manage Your School
            <br />
            Efficiently
          </h1>
          <p className="text-lg text-primary-foreground/80 max-w-md text-pretty">
            The all-in-one ERP platform for modern schools. Streamline admissions, fees, exams, and more.
          </p>

          {/* Feature highlights */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            {[
              "Student Management",
              "Fee Collection",
              "Exam Management",
              "Transport Tracking",
            ].map((feature) => (
              <div key={feature} className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-white/60" />
                <span className="text-sm text-primary-foreground/80">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-primary-foreground/60">
          Trusted by 500+ schools worldwide
        </p>
      </div>
    </div>

    {/* Right Panel - Login Form */}
    <div className="flex-1 flex items-center justify-center p-6 lg:p-12">
      <div className="w-full max-w-md space-y-8">
        {/* Mobile Logo */}
        <div className="lg:hidden text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Building2 className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold text-foreground">EduSaaS</span>
          </div>
        </div>

        {/* Header */}
        <div className="text-center lg:text-left">
          <h2 className="text-2xl font-semibold text-foreground">Welcome back</h2>
          <p className="text-muted-foreground mt-1">
            Enter your credentials to access your account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="name@school.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="h-11"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <button
                type="button"
                className="text-sm text-primary hover:underline"
                onClick={() => setShowForgotPassword(true)}
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-11 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-sm text-destructive bg-destructive/10 px-3 py-2 rounded-lg">
              {error}
            </div>
          )}

          <div className="flex items-center gap-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked: boolean) => setRememberMe(checked === true)}
            />
            <Label htmlFor="remember" className="text-sm font-normal cursor-pointer">
              Remember me for 30 days
            </Label>
          </div>

          <Button type="submit" className="w-full h-11" disabled={isLoading}>
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign in"
            )}
          </Button>
        </form>

        {/* Divider */}
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or try a demo account
            </span>
          </div>
        </div>

        {/* Demo Accounts */}
        <div className="space-y-3">
          {demoAccounts.map((account) => (
            <button
              key={account.role}
              onClick={() => handleDemoLogin(account.role)}
              className="w-full flex items-center gap-4 p-3 rounded-lg border border-border hover:border-primary hover:bg-accent transition-colors text-left group"
            >
              <div className={`h-10 w-10 rounded-lg ${account.color} flex items-center justify-center transition-transform group-hover:scale-105`}>
                <account.icon className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{account.title}</p>
                <p className="text-xs text-muted-foreground">{account.email}</p>
              </div>
              <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                Login
              </span>
            </button>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          By signing in, you agree to our{" "}
          <a href="#" className="text-primary hover:underline">Terms of Service</a>
          {" "}and{" "}
          <a href="#" className="text-primary hover:underline">Privacy Policy</a>
        </p>
      </div>
    </div>

    {/* Forgot Password Dialog */}
    <Dialog open={showForgotPassword} onOpenChange={setShowForgotPassword}>
      <DialogContent className="sm:max-w-md">
        {!resetSent ? (
          <>
            <DialogHeader>
              <DialogTitle>Reset your password</DialogTitle>
              <DialogDescription>
                Enter your email address and we will send you a link to reset your password.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleForgotPassword} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="reset-email">Email address</Label>
                <Input
                  id="reset-email"
                  type="email"
                  placeholder="name@school.edu"
                  value={resetEmail}
                  onChange={(e) => setResetEmail(e.target.value)}
                  required
                  className="h-11"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <Button
                  type="button"
                  variant="outline"
                  className="flex-1 bg-transparent"
                  onClick={closeForgotPassword}
                >
                  Cancel
                </Button>
                <Button type="submit" className="flex-1" disabled={resetLoading}>
                  {resetLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send reset link"
                  )}
                </Button>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-chart-2/10 flex items-center justify-center">
              <CheckCircle2 className="h-6 w-6 text-chart-2" />
            </div>
            <div className="space-y-2">
              <h3 className="text-lg font-semibold text-foreground">Check your email</h3>
              <p className="text-sm text-muted-foreground">
                We have sent a password reset link to{" "}
                <span className="font-medium text-foreground">{resetEmail}</span>
              </p>
            </div>
            <p className="text-xs text-muted-foreground">
              Did not receive the email? Check your spam folder or{" "}
              <button
                type="button"
                className="text-primary hover:underline"
                onClick={() => setResetSent(false)}
              >
                try again
              </button>
            </p>
            <Button className="w-full mt-4" onClick={closeForgotPassword}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to login
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  </div>
)
}
