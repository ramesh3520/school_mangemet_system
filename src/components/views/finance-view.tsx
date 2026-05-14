import * as React from 'react'
import {
  DollarSign, TrendingUp, TrendingDown, Download, Plus,
  ArrowUpRight, ArrowDownRight, Receipt, Wallet,
  CheckCircle2, AlertCircle, Clock, X, Filter, Search
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog, DialogContent, DialogDescription,
  DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import {
  ResponsiveContainer, XAxis, YAxis, Bar, BarChart,
  CartesianGrid, Area, AreaChart
} from 'recharts'

// ────────── DATA ──────────
const revenueData = [
  { month: 'Jan', revenue: 45000, expenses: 32000 },
  { month: 'Feb', revenue: 52000, expenses: 35000 },
  { month: 'Mar', revenue: 48000, expenses: 33000 },
  { month: 'Apr', revenue: 61000, expenses: 38000 },
  { month: 'May', revenue: 55000, expenses: 36000 },
  { month: 'Jun', revenue: 67000, expenses: 40000 },
]

const recentInvoices = [
  { id: 'INV-001', student: 'Emma Wilson',     grade: 'Grade 5',  amount: 1200, dueDate: '2026-02-15', status: 'paid',    paidDate: '2026-02-10' },
  { id: 'INV-002', student: 'Alex Johnson',    grade: 'Grade 8',  amount: 1200, dueDate: '2026-02-15', status: 'pending', paidDate: null },
  { id: 'INV-003', student: 'Sarah Davis',     grade: 'Grade 10', amount: 1500, dueDate: '2026-02-10', status: 'paid',    paidDate: '2026-02-08' },
  { id: 'INV-004', student: 'Michael Brown',   grade: 'Grade 7',  amount: 1200, dueDate: '2026-01-30', status: 'overdue', paidDate: null },
  { id: 'INV-005', student: 'Olivia Martinez', grade: 'Grade 9',  amount: 1500, dueDate: '2026-02-20', status: 'paid',    paidDate: '2026-02-18' },
]

const expenses = [
  { id: 'EXP-001', category: 'Salaries',    description: 'Monthly staff salaries',    amount: 28000, date: '2026-02-01', status: 'approved' },
  { id: 'EXP-002', category: 'Utilities',   description: 'Electricity & Water bills', amount: 3400,  date: '2026-02-03', status: 'approved' },
  { id: 'EXP-003', category: 'Supplies',    description: 'Stationery & Lab items',    amount: 1800,  date: '2026-02-05', status: 'pending'  },
  { id: 'EXP-004', category: 'Maintenance', description: 'Building & Equipment',      amount: 2100,  date: '2026-02-08', status: 'approved' },
]

const totalRevenue  = revenueData.reduce((s, r) => s + r.revenue,  0)
const totalExpenses = revenueData.reduce((s, r) => s + r.expenses, 0)
const netProfit     = totalRevenue - totalExpenses

const chartConfig = {
  revenue:  { label: 'Revenue',  color: 'var(--color-chart-1)' },
  expenses: { label: 'Expenses', color: 'var(--color-chart-3)' },
}

const avatarColors = ['bg-blue-500','bg-violet-500','bg-emerald-500','bg-amber-500','bg-rose-500']
const getInitials  = (name: string) => name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0,2)

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'paid':     return { label: 'Paid',     cls: 'badge-success', icon: CheckCircle2 }
    case 'pending':  return { label: 'Pending',  cls: 'badge-warning', icon: Clock }
    case 'overdue':  return { label: 'Overdue',  cls: 'badge-error',   icon: AlertCircle }
    case 'approved': return { label: 'Approved', cls: 'badge-success', icon: CheckCircle2 }
    default:         return { label: status,     cls: 'badge-neutral', icon: Clock }
  }
}

// ────────── COMPONENT ──────────
export function FinanceView() {
  const [isNewInvoiceOpen, setIsNewInvoiceOpen] = React.useState(false)

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Finance</h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            Track revenue, expenses, and financial performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2 text-sm">
            <Download className="h-4 w-4" /> Export Report
          </Button>
          <Button className="gap-2 text-sm shadow-md" onClick={() => setIsNewInvoiceOpen(true)}>
            <Plus className="h-4 w-4" /> New Invoice
          </Button>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: 'Total Revenue', value: `$${(totalRevenue/1000).toFixed(0)}k`,
            change: '+12%', isUp: true, icon: TrendingUp,
            gradient: 'stat-blue', sub: 'from last period',
          },
          {
            label: 'Total Expenses', value: `$${(totalExpenses/1000).toFixed(0)}k`,
            change: '+5%', isUp: false, icon: TrendingDown,
            gradient: 'stat-amber', sub: 'from last period',
          },
          {
            label: 'Net Profit', value: `$${(netProfit/1000).toFixed(0)}k`,
            change: '+18%', isUp: true, icon: DollarSign,
            gradient: 'stat-green', sub: 'from last period',
          },
        ].map((kpi) => (
          <div key={kpi.label} className="card-elevated rounded-xl p-5">
            <div className="flex items-start justify-between mb-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{kpi.label}</p>
                <p className="text-2xl font-bold text-foreground mt-1 tracking-tight">{kpi.value}</p>
              </div>
              <div className={`${kpi.gradient} p-2.5 rounded-xl`}>
                <kpi.icon className="h-5 w-5 text-white" />
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <span className={`inline-flex items-center gap-0.5 text-xs font-semibold px-1.5 py-0.5 rounded-md ${kpi.isUp ? 'text-emerald-700 bg-emerald-50' : 'text-rose-600 bg-rose-50'}`}>
                {kpi.isUp ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                {kpi.change}
              </span>
              <span className="text-xs text-muted-foreground">{kpi.sub}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ── Revenue Chart ── */}
      <div className="card-elevated rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-foreground">Revenue vs Expenses</h3>
            <p className="text-xs text-muted-foreground mt-0.5">Monthly financial overview for H1 2026</p>
          </div>
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: 'var(--color-chart-1)' }}></span>Revenue
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <span className="inline-block w-2.5 h-2.5 rounded-full" style={{ background: 'var(--color-chart-3)' }}></span>Expenses
            </span>
          </div>
        </div>
        <ChartContainer config={chartConfig} className="h-52 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={revenueData} margin={{ left: -15, right: 4, top: 4, bottom: 0 }}>
              <defs>
                <linearGradient id="gradRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="var(--color-chart-1)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="var(--color-chart-1)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="gradExp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor="var(--color-chart-3)" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="var(--color-chart-3)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" opacity={0.5} />
              <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }} />
              <YAxis tickLine={false} axisLine={false} tick={{ fill: 'var(--color-muted-foreground)', fontSize: 11 }} tickFormatter={(v) => `$${(v/1000).toFixed(0)}k`} />
              <ChartTooltip content={<ChartTooltipContent />} cursor={{ stroke: 'var(--color-border)', strokeWidth: 1 }} />
              <Area type="monotone" dataKey="revenue"  stroke="var(--color-chart-1)" strokeWidth={2} fill="url(#gradRev)" dot={false} />
              <Area type="monotone" dataKey="expenses" stroke="var(--color-chart-3)" strokeWidth={2} fill="url(#gradExp)" dot={false} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </div>

      {/* ── Tabs ── */}
      <Tabs defaultValue="invoices" className="space-y-4">
        <TabsList className="bg-muted h-9">
          <TabsTrigger value="invoices" className="gap-1.5 text-xs">
            <Receipt className="h-3.5 w-3.5" /> Invoices
          </TabsTrigger>
          <TabsTrigger value="expenses" className="gap-1.5 text-xs">
            <Wallet className="h-3.5 w-3.5" /> Expenses
          </TabsTrigger>
        </TabsList>

        {/* ── Invoices Tab ── */}
        <TabsContent value="invoices">
          <div className="card-elevated rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border">
              <h3 className="text-sm font-semibold text-foreground">Recent Invoices</h3>
              <p className="text-xs text-muted-foreground mt-0.5">{recentInvoices.length} invoices generated</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    {['Invoice', 'Student', 'Amount', 'Due Date', 'Status', ''].map((h) => (
                      <th key={h} className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3 first:pl-5">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {recentInvoices.map((inv, idx) => {
                    const s = getStatusConfig(inv.status)
                    return (
                      <tr key={inv.id} className="table-row-hover">
                        <td className="px-5 py-3.5">
                          <span className="text-xs font-mono font-semibold text-primary">{inv.id}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2.5">
                            <Avatar className="h-7 w-7">
                              <AvatarFallback className={`${avatarColors[idx % avatarColors.length]} text-white text-[10px] font-bold`}>
                                {getInitials(inv.student)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="text-xs font-semibold text-foreground">{inv.student}</p>
                              <p className="text-[10px] text-muted-foreground">{inv.grade}</p>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-sm font-bold text-foreground">${inv.amount.toLocaleString()}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-xs text-muted-foreground">{inv.dueDate}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${s.cls}`}>
                            <s.icon className="h-3 w-3" />{s.label}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          <Button variant="ghost" size="sm" className="text-xs text-primary h-7">View</Button>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* ── Expenses Tab ── */}
        <TabsContent value="expenses">
          <div className="card-elevated rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-border flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-foreground">Expense Records</h3>
                <p className="text-xs text-muted-foreground mt-0.5">{expenses.length} records this month</p>
              </div>
              <Button size="sm" variant="outline" className="gap-1.5 text-xs">
                <Plus className="h-3.5 w-3.5" /> Add Expense
              </Button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/40">
                    {['ID', 'Category', 'Description', 'Amount', 'Date', 'Status'].map((h) => (
                      <th key={h} className="text-left text-xs font-semibold text-muted-foreground uppercase tracking-wider px-5 py-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {expenses.map((exp) => {
                    const s = getStatusConfig(exp.status)
                    return (
                      <tr key={exp.id} className="table-row-hover">
                        <td className="px-5 py-3.5">
                          <span className="text-xs font-mono font-semibold text-muted-foreground">{exp.id}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="inline-flex items-center text-xs font-medium px-2 py-0.5 rounded-md badge-info">{exp.category}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-xs text-foreground">{exp.description}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-sm font-bold text-foreground">${exp.amount.toLocaleString()}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className="text-xs text-muted-foreground">{exp.date}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full ${s.cls}`}>
                            <s.icon className="h-3 w-3" />{s.label}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>
      </Tabs>

      {/* ── New Invoice Dialog ── */}
      <Dialog open={isNewInvoiceOpen} onOpenChange={setIsNewInvoiceOpen}>
        <DialogContent className="sm:max-w-[520px]">
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Create New Invoice</DialogTitle>
            <DialogDescription className="text-xs">Fill in the invoice details below.</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-3">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Student *</Label>
              <Select>
                <SelectTrigger className="text-sm"><SelectValue placeholder="Select student" /></SelectTrigger>
                <SelectContent>
                  {recentInvoices.map((inv) => (
                    <SelectItem key={inv.id} value={inv.student}>{inv.student} · {inv.grade}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Amount ($) *</Label>
                <Input type="number" placeholder="1200" className="text-sm" />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-semibold">Due Date *</Label>
                <Input type="date" className="text-sm" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Invoice Type *</Label>
              <Select>
                <SelectTrigger className="text-sm"><SelectValue placeholder="Select type" /></SelectTrigger>
                <SelectContent>
                  {['Tuition Fee','Transport Fee','Library Fee','Examination Fee','Hostel Fee','Other'].map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold">Description (Optional)</Label>
              <Input placeholder="Additional notes…" className="text-sm" />
            </div>
          </div>
          <DialogFooter className="gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsNewInvoiceOpen(false)}>Cancel</Button>
            <Button size="sm" className="gap-1.5" onClick={() => setIsNewInvoiceOpen(false)}>
              <Receipt className="h-3.5 w-3.5" /> Create Invoice
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
