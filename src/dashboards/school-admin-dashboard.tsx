import * as React from 'react'
import {
  GraduationCap, Users, DollarSign, AlertCircle,
  TrendingUp, TrendingDown, ArrowRight, CheckCircle2,
  BookOpen, Clock, Activity, MessageSquare, Zap,
  BarChart2, ArrowUpRight, ArrowDownRight, Bell
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { ResponsiveContainer, XAxis, YAxis, Area, AreaChart, CartesianGrid, Bar, BarChart } from 'recharts'

// ───────── DATA ─────────
const kpis = [
  {
    title: 'Total Students',
    value: '1,247',
    change: '+23',
    direction: 'up' as const,
    sub: 'new this month',
    icon: GraduationCap,
    accent: '#4f46e5',
    bg: 'rgba(79,70,229,.08)',
    spark: [72,78,75,83,80,88,90],
  },
  {
    title: 'Staff Present',
    value: '48 / 52',
    change: '92%',
    direction: 'up' as const,
    sub: 'attendance today',
    icon: Users,
    accent: '#059669',
    bg: 'rgba(5,150,105,.08)',
    spark: [88,90,87,93,91,95,92],
  },
  {
    title: "Fee Collected",
    value: '$78,500',
    change: '+12%',
    direction: 'up' as const,
    sub: 'vs last month',
    icon: DollarSign,
    accent: '#d97706',
    bg: 'rgba(217,119,6,.08)',
    spark: [40,50,45,62,58,72,76],
  },
  {
    title: 'Pending Dues',
    value: '$21,500',
    change: '18',
    direction: 'down' as const,
    sub: 'students overdue',
    icon: AlertCircle,
    accent: '#dc2626',
    bg: 'rgba(220,38,38,.08)',
    spark: [32,28,36,30,24,20,18],
  },
]

const attendanceData = [
  { day: 'Mon', students: 95, staff: 96 },
  { day: 'Tue', students: 92, staff: 94 },
  { day: 'Wed', students: 88, staff: 92 },
  { day: 'Thu', students: 94, staff: 98 },
  { day: 'Fri', students: 91, staff: 90 },
  { day: 'Sat', students: 78, staff: 85 },
]

const revenueData = [
  { month: 'Jan', collected: 85, pending: 15 },
  { month: 'Feb', collected: 92, pending: 8 },
  { month: 'Mar', collected: 78, pending: 22 },
  { month: 'Apr', collected: 95, pending: 5 },
  { month: 'May', collected: 88, pending: 12 },
]

const activities = [
  { id:1, icon: GraduationCap, color:'#4f46e5', bg:'rgba(79,70,229,.1)',  title:'New Admission', desc:'Emma Wilson — Grade 5A',        time:'10m ago' },
  { id:2, icon: DollarSign,    color:'#059669', bg:'rgba(5,150,105,.1)',   title:'Fee Payment',   desc:'$450 from John Smith · INV-2045', time:'25m ago' },
  { id:3, icon: GraduationCap, color:'#4f46e5', bg:'rgba(79,70,229,.1)',  title:'New Admission', desc:'Alex Johnson — Grade 8B',         time:'1h ago' },
  { id:4, icon: AlertCircle,   color:'#d97706', bg:'rgba(217,119,6,.1)',  title:'Fee Overdue',   desc:'18 students notified via SMS',    time:'3h ago' },
  { id:5, icon: DollarSign,    color:'#059669', bg:'rgba(5,150,105,.1)',   title:'Fee Payment',   desc:'$650 from Sarah Davis · INV-2044',time:'4h ago' },
]

const chartConfig = {
  students: { label:'Students',  color:'var(--color-chart-1)' },
  staff:    { label:'Staff',     color:'var(--color-chart-2)' },
  collected:{ label:'Collected', color:'var(--color-chart-1)' },
  pending:  { label:'Pending',   color:'var(--color-chart-3)' },
}

// ───────── SPARKLINE ─────────
function Spark({ data, color }: { data: number[]; color: string }) {
  const h = 28, w = 72
  const max = Math.max(...data), min = Math.min(...data), range = max - min || 1
  const pts = data.map((v, i) => `${(i/(data.length-1))*w},${h - ((v-min)/range)*(h-4)}`).join(' ')
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none">
      <polyline points={pts} stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// ───────── KPI CARD ─────────
function KpiCard({ kpi, delay = 0 }: { kpi: typeof kpis[0]; delay?: number }) {
  const up = kpi.direction === 'up'
  return (
    <div
      className="card-base card-hover rounded-xl p-5 animate-slide-up cursor-default"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Top row */}
      <div className="flex items-start justify-between mb-4">
        <div className="p-2.5 rounded-xl" style={{ background: kpi.bg }}>
          <kpi.icon className="h-5 w-5" style={{ color: kpi.accent }} />
        </div>
        <Spark data={kpi.spark} color={kpi.accent} />
      </div>
      {/* Value */}
      <div className="mb-3">
        <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">{kpi.title}</p>
        <p className="text-2xl font-bold tracking-tight text-foreground">{kpi.value}</p>
      </div>
      {/* Trend */}
      <div className="flex items-center gap-1.5">
        <span
          className="inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full"
          style={{
            background: up ? 'rgba(5,150,105,.1)' : 'rgba(220,38,38,.1)',
            color: up ? '#059669' : '#dc2626',
          }}
        >
          {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {kpi.change}
        </span>
        <span className="text-xs text-muted-foreground">{kpi.sub}</span>
      </div>
    </div>
  )
}

// ───────── MAIN ─────────
export function SchoolAdminDashboard() {
  const today = new Date().toLocaleDateString('en-US', {
    weekday:'long', month:'long', day:'numeric', year:'numeric'
  })

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Page Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-[11px] font-semibold text-muted-foreground uppercase tracking-widest mb-1">{today}</p>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Good morning, <span className="text-gradient">Admin 👋</span>
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">Here's an overview of your school today</p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <Button variant="outline" size="sm" className="gap-2 text-sm h-9">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Alerts</span>
            <span className="bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">3</span>
          </Button>
          <Button size="sm" className="gap-2 text-sm h-9 shadow-sm">
            <Zap className="h-4 w-4" />
            Quick Action
          </Button>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 stagger">
        {kpis.map((kpi, i) => <KpiCard key={kpi.title} kpi={kpi} delay={i * 50} />)}
      </div>

      {/* ── Secondary Stats Strip ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { label:'New Admissions',  value:'23',   icon:TrendingUp,   color:'#4f46e5' },
          { label:'SMS Sent Today',  value:'142',  icon:MessageSquare,color:'#0284c7' },
          { label:'Exams This Month',value:'8',    icon:BookOpen,     color:'#7c3aed' },
          { label:'Avg Attendance',  value:'91%',  icon:Activity,     color:'#d97706' },
        ].map((s) => (
          <div key={s.label} className="card-base rounded-xl px-4 py-3 flex items-center gap-3">
            <div className="p-2 rounded-lg flex-shrink-0" style={{ background: s.color+'14' }}>
              <s.icon className="h-4 w-4" style={{ color: s.color }} />
            </div>
            <div className="min-w-0">
              <p className="text-base font-bold text-foreground leading-none">{s.value}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5 truncate">{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Charts Row ── */}
      <div className="grid gap-4 lg:grid-cols-5">

        {/* Attendance Area Chart */}
        <div className="card-base rounded-xl p-5 lg:col-span-3">
          <div className="flex items-start justify-between mb-5">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Attendance This Week</h3>
              <p className="text-[11px] text-muted-foreground mt-0.5">Student vs Staff daily %</p>
            </div>
            <div className="flex items-center gap-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full inline-block bg-indigo-500" />Students
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full inline-block bg-emerald-500" />Staff
              </span>
            </div>
          </div>
          <ChartContainer config={chartConfig} className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData} margin={{ top:4, right:4, left:-24, bottom:0 }}>
                <defs>
                  <linearGradient id="gS" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#4f46e5" stopOpacity={0.15}/>
                    <stop offset="100%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="gT" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#059669" stopOpacity={0.12}/>
                    <stop offset="100%" stopColor="#059669" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={`rgba(0,0,0,.06)`} />
                <XAxis dataKey="day" tickLine={false} axisLine={false} tick={{ fill:'var(--color-muted-foreground)', fontSize:11 }} />
                <YAxis tickLine={false} axisLine={false} tick={{ fill:'var(--color-muted-foreground)', fontSize:11 }} domain={[70,100]} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area type="monotone" dataKey="students" stroke="#4f46e5" strokeWidth={2} fill="url(#gS)" dot={false} />
                <Area type="monotone" dataKey="staff"    stroke="#059669" strokeWidth={2} fill="url(#gT)" dot={false} />
              </AreaChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        {/* Fee Collection Donut + Bar hybrid */}
        <div className="card-base rounded-xl p-5 lg:col-span-2 flex flex-col">
          <div className="mb-4">
            <h3 className="text-sm font-semibold text-foreground">Fee Collection</h3>
            <p className="text-[11px] text-muted-foreground mt-0.5">Monthly breakdown</p>
          </div>
          <div className="flex-1">
            <ChartContainer config={chartConfig} className="h-48 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData} barSize={14} margin={{ left:-24, right:4, top:4, bottom:0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,.05)" vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tick={{ fill:'var(--color-muted-foreground)', fontSize:11 }} />
                  <YAxis tickLine={false} axisLine={false} tick={{ fill:'var(--color-muted-foreground)', fontSize:11 }} unit="%" />
                  <ChartTooltip content={<ChartTooltipContent />} cursor={{ fill:'rgba(0,0,0,.03)' }} />
                  <Bar dataKey="collected" fill="#059669" radius={[4,4,0,0]} name="Collected %" />
                  <Bar dataKey="pending"   fill="#d97706" radius={[4,4,0,0]} name="Pending %" />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
          {/* Summary row */}
          <div className="grid grid-cols-2 gap-2 mt-3 pt-3 border-t border-border">
            <div className="text-center">
              <p className="text-base font-bold text-emerald-600">$78.5k</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Collected</p>
            </div>
            <div className="text-center border-l border-border">
              <p className="text-base font-bold text-amber-600">$21.5k</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">Pending</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Row ── */}
      <div className="grid gap-4 lg:grid-cols-5">

        {/* Activity Feed */}
        <div className="card-base rounded-xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-foreground">Recent Activity</h3>
            <Button variant="ghost" size="sm" className="text-[11px] text-primary h-7 gap-1 px-2">
              View all <ArrowRight className="h-3 w-3" />
            </Button>
          </div>
          <div className="space-y-3">
            {activities.map((a) => (
              <div key={a.id} className="flex items-start gap-3 group">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center mt-0.5" style={{ background: a.bg }}>
                  <a.icon className="h-4 w-4" style={{ color: a.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-foreground leading-none">{a.title}</p>
                  <p className="text-[11px] text-muted-foreground mt-0.5 truncate">{a.desc}</p>
                </div>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap flex-shrink-0 mt-0.5">{a.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right 3 mini cards */}
        <div className="lg:col-span-3 grid gap-4 sm:grid-cols-3">

          {/* Upcoming Exams */}
          <div className="card-base rounded-xl p-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg icon-violet flex items-center justify-center flex-shrink-0">
                <BookOpen className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground leading-none">Upcoming Exams</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Next 2 weeks</p>
              </div>
            </div>
            <div className="space-y-2.5">
              {[
                { name:'Math Final',    cls:'Gr.10', date:'May 12' },
                { name:'Science Test',  cls:'Gr.8',  date:'May 15' },
                { name:'English Exam',  cls:'Gr.7',  date:'May 18' },
              ].map((e) => (
                <div key={e.name} className="flex items-center justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-foreground truncate">{e.name}</p>
                    <p className="text-[10px] text-muted-foreground">{e.cls}</p>
                  </div>
                  <span className="text-[10px] font-semibold text-muted-foreground flex-shrink-0 ml-2">{e.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Today's Schedule */}
          <div className="card-base rounded-xl p-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg icon-amber flex items-center justify-center flex-shrink-0">
                <Clock className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground leading-none">Schedule</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">Today's tasks</p>
              </div>
            </div>
            <div className="space-y-2.5">
              {[
                { task:'Staff Meeting',        time:'10:00 AM', done:true  },
                { task:'Parent-Teacher Meet',  time:'2:00 PM',  done:false },
                { task:'Fee Reminder SMS',     time:'4:00 PM',  done:false },
              ].map((t) => (
                <div key={t.task} className="flex items-center gap-2">
                  {t.done
                    ? <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0" />
                    : <div className="h-3.5 w-3.5 rounded-full border border-border flex-shrink-0" />
                  }
                  <span className={`flex-1 text-[11px] min-w-0 truncate ${t.done ? 'line-through text-muted-foreground' : 'text-foreground font-medium'}`}>{t.task}</span>
                  <span className="text-[10px] text-muted-foreground whitespace-nowrap">{t.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* System Health */}
          <div className="card-base rounded-xl p-5">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-8 h-8 rounded-lg icon-cyan flex items-center justify-center flex-shrink-0">
                <BarChart2 className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-semibold text-foreground leading-none">System</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">All running</p>
              </div>
            </div>
            <div className="space-y-3">
              {[
                { label:'Database',    pct:98, color:'#059669' },
                { label:'SMS Gateway', pct:100,color:'#4f46e5' },
                { label:'Storage',     pct:64, color:'#d97706' },
              ].map((s) => (
                <div key={s.label}>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-muted-foreground">{s.label}</span>
                    <span className="font-bold" style={{ color: s.color }}>{s.pct}%</span>
                  </div>
                  <div className="prog-track">
                    <div className="prog-fill" style={{ width:`${s.pct}%`, background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}
