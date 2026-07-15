import React, { useState } from "react";
import {
  Sun, Zap, Leaf, TrendingUp, ChevronRight, ChevronLeft, Star,
  Download, MessageCircle, Calendar, FileText, Settings,
  Users, BarChart2, Package, DollarSign, CheckCircle, Clock,
  Wrench, Shield, Upload, Camera, MapPin, Bell,
  Plus, Edit, Moon, ArrowRight, Battery, Phone, User,
  Menu, X, ClipboardList, LayoutDashboard, Award, Receipt,
  Globe, Play, Info, Send, Filter,
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell,
} from "recharts";

// ─── Utility ─────────────────────────────────────────────────────────────────
function cn(...classes: (string | boolean | undefined | null)[]) {
  return classes.filter(Boolean).join(" ");
}

// ─── Types ───────────────────────────────────────────────────────────────────
type View = "landing" | "quote" | "dashboard" | "crm" | "admin" | "technician";
type QuoteStep = 1 | 2 | 3 | 4 | 5;

// ─── Static data ─────────────────────────────────────────────────────────────
const ROI_CHART_DATA = Array.from({ length: 13 }, (_, i) => {
  const yr = i * 2 + 1;
  const base = 180000;
  const rate = 0.06;
  return {
    year: `Y${yr}`,
    cumulative: Math.round(base * yr * (1 + rate * i * 0.4)),
    annual: Math.round(base * (1 + rate * i * 0.5)),
  };
});

const MONTHLY_REVENUE = [
  { month: "Jan", revenue: 2400000, leads: 42 },
  { month: "Feb", revenue: 1800000, leads: 35 },
  { month: "Mar", revenue: 3200000, leads: 58 },
  { month: "Apr", revenue: 2900000, leads: 51 },
  { month: "May", revenue: 3800000, leads: 67 },
  { month: "Jun", revenue: 4200000, leads: 74 },
  { month: "Jul", revenue: 4500000, leads: 79 },
  { month: "Aug", revenue: 3600000, leads: 63 },
];

const PIPELINE_PIE = [
  { name: "New", value: 45, color: "#64748b" },
  { name: "Contacted", value: 32, color: "#0EA5E9" },
  { name: "Site Survey", value: 24, color: "#F59E0B" },
  { name: "Quoted", value: 18, color: "#8B5CF6" },
  { name: "Won", value: 12, color: "#10B981" },
];

const TESTIMONIALS = [
  {
    name: "Ahmed Hassan",
    location: "Lahore",
    rating: 5,
    text: "SolarEdge transformed our electricity bills from PKR 45,000/month to virtually zero. The ROI was exactly as quoted — we hit breakeven in under 4 years.",
    system: "10 kW Hybrid System",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=64&h=64&fit=crop&auto=format",
  },
  {
    name: "Fatima Malik",
    location: "Karachi",
    rating: 5,
    text: "The online quote tool gave us an accurate estimate within minutes. Installation was clean, professional, and on schedule. Highly recommended!",
    system: "7 kW On-Grid System",
    photo: "https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=64&h=64&fit=crop&auto=format",
  },
  {
    name: "Muhammad Tariq",
    location: "Islamabad",
    rating: 5,
    text: "Our factory now runs 80% on solar. The monitoring dashboard makes it easy to track generation vs. consumption in real time. Excellent service.",
    system: "50 kW Commercial System",
    photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=64&h=64&fit=crop&auto=format",
  },
];

const GALLERY = [
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=270&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=400&h=270&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1548345680-f5475ea5df84?w=400&h=270&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1566093097221-ac2335b09e70?w=400&h=270&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1611365892117-00a71b88b7b6?w=400&h=270&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=270&fit=crop&auto=format",
];

const CRM_LEADS: Record<string, { id: string; name: string; phone: string; location: string; bill: string; score: number }[]> = {
  new: [
    { id: "L001", name: "Usman Farooq", phone: "+92 300 1234567", location: "DHA Phase 5, Lahore", bill: "PKR 35,000/mo", score: 85 },
    { id: "L002", name: "Sara Khan", phone: "+92 321 9876543", location: "Gulberg, Lahore", bill: "PKR 22,000/mo", score: 72 },
  ],
  contacted: [
    { id: "L003", name: "Imran Sheikh", phone: "+92 333 5551234", location: "Bahria Town, Rwp", bill: "PKR 58,000/mo", score: 91 },
    { id: "L004", name: "Nadia Akhtar", phone: "+92 345 4443333", location: "F-7, Islamabad", bill: "PKR 41,000/mo", score: 78 },
  ],
  survey: [
    { id: "L005", name: "Tariq Industries", phone: "+92 42 111 222 333", location: "SITE Area, Karachi", bill: "PKR 280,000/mo", score: 96 },
  ],
  quoted: [
    { id: "L006", name: "Bilal Ahmad", phone: "+92 300 7777888", location: "Model Town, Lahore", bill: "PKR 29,000/mo", score: 83 },
    { id: "L007", name: "Amna Hussain", phone: "+92 311 6666555", location: "Johar Town, Lahore", bill: "PKR 19,000/mo", score: 69 },
  ],
  negotiation: [
    { id: "L008", name: "Rashid Builders", phone: "+92 21 3344 5566", location: "Clifton, Karachi", bill: "PKR 150,000/mo", score: 88 },
  ],
  won: [
    { id: "L009", name: "Dr. Aisha Rizvi", phone: "+92 300 9998887", location: "E-11, Islamabad", bill: "PKR 33,000/mo", score: 94 },
  ],
  lost: [
    { id: "L010", name: "Malik Textile", phone: "+92 61 4455 6677", location: "Multan Industrial", bill: "PKR 95,000/mo", score: 45 },
  ],
};

// ─── Design primitives ────────────────────────────────────────────────────────

type BadgeVariant = "default" | "success" | "warning" | "info" | "danger" | "muted";

function Badge({ children, variant = "default" }: { children: React.ReactNode; variant?: BadgeVariant }) {
  const v: Record<BadgeVariant, string> = {
    default: "bg-primary/10 text-primary",
    success: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300",
    warning: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300",
    info: "bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300",
    danger: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300",
    muted: "bg-muted text-muted-foreground",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium", v[variant])}>
      {children}
    </span>
  );
}

type BtnVariant = "primary" | "secondary" | "outline" | "ghost" | "yellow";
type BtnSize = "sm" | "md" | "lg";

function Btn({
  children, variant = "primary", size = "md", onClick, className, disabled,
}: {
  children: React.ReactNode;
  variant?: BtnVariant;
  size?: BtnSize;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}) {
  const base = "inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.97]";
  const sizes: Record<BtnSize, string> = { sm: "px-3.5 py-1.5 text-xs", md: "px-5 py-2.5 text-sm", lg: "px-7 py-3.5 text-base" };
  const variants: Record<BtnVariant, string> = {
    primary: "bg-primary text-primary-foreground hover:opacity-90 shadow-sm",
    secondary: "bg-sky-500 text-white hover:bg-sky-600 shadow-sm",
    outline: "border border-border text-foreground hover:bg-muted",
    ghost: "text-foreground hover:bg-muted",
    yellow: "bg-amber-400 text-gray-900 hover:bg-amber-500 shadow-sm",
  };
  return (
    <button onClick={onClick} disabled={disabled} className={cn(base, sizes[size], variants[variant], className)}>
      {children}
    </button>
  );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("bg-card rounded-2xl border border-border shadow-sm", className)}>{children}</div>;
}

function TextInput({
  label, type = "text", value, onChange, placeholder, prefix, suffix,
}: {
  label?: string; type?: string; value?: string | number;
  onChange?: (v: string) => void; placeholder?: string; prefix?: string; suffix?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-sm font-medium text-foreground">{label}</label>}
      <div className="relative flex items-center">
        {prefix && <span className="absolute left-3 text-muted-foreground text-sm font-medium select-none">{prefix}</span>}
        <input
          type={type}
          value={value}
          onChange={e => onChange?.(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full bg-input-background border border-border rounded-xl py-2.5 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all",
            prefix ? "pl-12 pr-3" : "px-3",
            suffix ? "pr-14" : ""
          )}
        />
        {suffix && <span className="absolute right-3 text-muted-foreground text-xs font-medium select-none">{suffix}</span>}
      </div>
    </div>
  );
}

// ─── Navigation ───────────────────────────────────────────────────────────────

const NAV_ITEMS: { label: string; view: View }[] = [
  { label: "Home", view: "landing" },
  { label: "Get Quote", view: "quote" },
  { label: "My Dashboard", view: "dashboard" },
  { label: "Sales CRM", view: "crm" },
  { label: "Admin", view: "admin" },
  { label: "Field Tech", view: "technician" },
];

function Nav({
  view, setView, dark, setDark, mobileOpen, setMobileOpen,
}: {
  view: View; setView: (v: View) => void;
  dark: boolean; setDark: (d: boolean) => void;
  mobileOpen: boolean; setMobileOpen: (o: boolean) => void;
}) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        <button onClick={() => setView("landing")} className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
            <Sun size={17} className="text-white" />
          </div>
          <span className="font-extrabold text-lg text-foreground tracking-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Solar<span className="text-primary">Edge</span>
          </span>
        </button>

        <div className="hidden md:flex items-center gap-0.5">
          {NAV_ITEMS.map(item => (
            <button
              key={item.view}
              onClick={() => setView(item.view)}
              className={cn(
                "px-3.5 py-2 rounded-lg text-sm font-medium transition-all",
                view === item.view
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDark(!dark)}
            className="w-9 h-9 flex items-center justify-center rounded-xl hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          >
            {dark ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <div className="hidden sm:block">
            <Btn variant="primary" size="sm" onClick={() => setView("quote")}>
              Get Quote
            </Btn>
          </div>
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl hover:bg-muted text-muted-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-card border-t border-border px-4 pb-4 pt-2">
          {NAV_ITEMS.map(item => (
            <button
              key={item.view}
              onClick={() => { setView(item.view); setMobileOpen(false); }}
              className={cn(
                "w-full text-left px-3 py-2.5 rounded-xl text-sm font-medium transition-all mt-0.5",
                view === item.view ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────

function LandingPage({ setView }: { setView: (v: View) => void }) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gray-900">
          <img
            src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&h=900&fit=crop&auto=format"
            alt="Solar panels on rooftop at sunset"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-950/95 via-gray-900/75 to-gray-900/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950/40 via-transparent to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-28 pb-20">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-amber-400/15 backdrop-blur-sm text-amber-300 px-4 py-1.5 rounded-full text-xs font-semibold mb-6 border border-amber-400/25 tracking-wide uppercase">
              <Zap size={12} />
              Pakistan's #1 Solar Quotation Platform
            </div>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Power Your
              <br />
              <span className="text-amber-400">Future</span> With
              <br />Solar Energy
            </h1>

            <p className="text-lg text-gray-300 mb-10 leading-relaxed max-w-xl">
              Get a precise, itemized solar quotation in under 3 minutes. Compare systems, calculate ROI, and connect with certified installers — all in one platform.
            </p>

            <div className="flex flex-wrap gap-4">
              <Btn variant="yellow" size="lg" onClick={() => setView("quote")}>
                Get Instant Quote
                <ArrowRight size={18} />
              </Btn>
              <button className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl border border-white/20 text-white text-base font-semibold hover:bg-white/10 transition-all">
                <div className="w-8 h-8 bg-white/15 rounded-full flex items-center justify-center">
                  <Play size={14} className="ml-0.5" />
                </div>
                Watch How It Works
              </button>
            </div>

            <div className="flex flex-wrap gap-10 mt-14 pt-10 border-t border-white/10">
              {[
                { label: "Systems Installed", value: "4,200+" },
                { label: "MW Commissioned", value: "28 MW" },
                { label: "Customer Savings", value: "PKR 2.4B" },
                { label: "Avg. ROI Period", value: "4.2 yrs" },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-white" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-400 mt-1 tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Solar */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <Badge variant="success">Why Solar?</Badge>
            <h2 className="text-4xl font-extrabold text-foreground mt-4 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Smart Energy. Smarter Investment.
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed">
              Solar isn't just clean energy — it's a high-return investment that pays for itself and keeps generating value for decades.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <DollarSign size={22} className="text-emerald-600" />, title: "Reduce Bills by 90%", desc: "Most households eliminate their electricity costs entirely within the first year of going solar.", bg: "bg-emerald-50 dark:bg-emerald-900/20" },
              { icon: <TrendingUp size={22} className="text-sky-600" />, title: "4–6 Year ROI", desc: "Your system pays itself back quickly, then generates free power for 20+ more years afterward.", bg: "bg-sky-50 dark:bg-sky-900/20" },
              { icon: <Leaf size={22} className="text-green-600" />, title: "Clean & Sustainable", desc: "Reduce your carbon footprint. Each 5kW system offsets ~6 tonnes of CO₂ annually.", bg: "bg-green-50 dark:bg-green-900/20" },
              { icon: <Shield size={22} className="text-violet-600" />, title: "25-Year Warranty", desc: "Industry-leading panel warranties with local installation guarantee and priority after-sales support.", bg: "bg-violet-50 dark:bg-violet-900/20" },
            ].map(item => (
              <Card key={item.title} className="p-6 hover:shadow-md transition-shadow">
                <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center mb-4", item.bg)}>
                  {item.icon}
                </div>
                <h3 className="font-bold text-foreground mb-2 text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-muted/40">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <Badge variant="info">Simple Process</Badge>
            <h2 className="text-4xl font-extrabold text-foreground mt-4 mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              From Quote to Power in Days
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", icon: <Receipt size={28} className="text-amber-500" />, title: "Enter Your Bill", desc: "Input your monthly electricity bill or units. Our algorithm instantly recommends the right system size for your property." },
              { step: "02", icon: <ClipboardList size={28} className="text-sky-500" />, title: "Get Your Quote", desc: "Receive a detailed, itemized quotation with full ROI projection, payback period, and 25-year savings breakdown." },
              { step: "03", icon: <Zap size={28} className="text-emerald-500" />, title: "Go Solar", desc: "Approve the quote, schedule your installation, and start generating clean power within days. We handle everything." },
            ].map((item, i) => (
              <div key={item.step} className="flex flex-col items-center text-center">
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-card rounded-2xl shadow-md border border-border flex items-center justify-center">
                    {item.icon}
                  </div>
                  <span className="absolute -top-2.5 -right-2.5 w-7 h-7 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold shadow-sm" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                    {item.step}
                  </span>
                </div>
                <h3 className="font-bold text-foreground mb-2 text-lg" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                {i < 2 && (
                  <div className="hidden md:block absolute">
                  </div>
                )}
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Btn variant="primary" size="lg" onClick={() => setView("quote")}>
              Start Your Quote Now
              <ArrowRight size={18} />
            </Btn>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-16">
            <Badge variant="warning">Testimonials</Badge>
            <h2 className="text-4xl font-extrabold text-foreground mt-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Trusted by 4,200+ Customers
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(t => (
              <Card key={t.name} className="p-6 flex flex-col">
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed flex-1 italic mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <img src={t.photo} alt={t.name} className="w-10 h-10 rounded-full object-cover bg-muted" />
                  <div>
                    <div className="font-semibold text-sm text-foreground">{t.name}</div>
                    <div className="text-xs text-muted-foreground">{t.location} · {t.system}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <Badge variant="success">Our Installations</Badge>
            <h2 className="text-4xl font-extrabold text-foreground mt-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              Solar Done Right
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {GALLERY.map((src, i) => (
              <div key={i} className="aspect-video rounded-2xl overflow-hidden bg-muted group cursor-pointer">
                <img src={src} alt={`Solar installation ${i + 1}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Ready to Go Solar?
          </h2>
          <p className="text-emerald-100 mb-8 text-lg">Get your personalized, itemized quote in minutes. No commitment required.</p>
          <Btn variant="yellow" size="lg" onClick={() => setView("quote")}>
            Get Free Instant Quote
            <ArrowRight size={18} />
          </Btn>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-950 text-gray-500 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-7 h-7 bg-primary rounded-lg flex items-center justify-center">
                  <Sun size={14} className="text-white" />
                </div>
                <span className="font-extrabold text-white text-base" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                  Solar<span className="text-primary">Edge</span>
                </span>
              </div>
              <p className="text-sm leading-relaxed">Pakistan's leading solar quotation and installation management platform. NEPRA certified.</p>
            </div>
            {[
              { title: "Company", links: ["About Us", "Our Team", "Careers", "Blog"] },
              { title: "Products", links: ["On-Grid Systems", "Off-Grid Systems", "Hybrid Systems", "Battery Storage"] },
              { title: "Support", links: ["Help Center", "Contact Us", "Warranty Claims", "Site Survey"] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="text-white font-semibold mb-4 text-sm tracking-wide">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(link => (
                    <li key={link}>
                      <a href="#" className="text-sm hover:text-white transition-colors">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs">© 2025 SolarEdge Pakistan. All rights reserved.</p>
            <div className="flex gap-5 text-xs">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ─── Quote Flow ───────────────────────────────────────────────────────────────

function QuoteFlow({ setView }: { setView: (v: View) => void }) {
  const [step, setStep] = useState<QuoteStep>(1);
  const [bill, setBill] = useState("25000");
  const [inputMode, setInputMode] = useState<"bill" | "units">("bill");
  const [units, setUnits] = useState("350");
  const [property, setProperty] = useState("residential");
  const [roof, setRoof] = useState("pitched");
  const [systemKw, setSystemKw] = useState(5);
  const [systemType, setSystemType] = useState("hybrid");
  const [panelBrand, setPanelBrand] = useState("jinko");
  const [inverterBrand, setInverterBrand] = useState("huawei");
  const [batteryBrand, setBatteryBrand] = useState("pylontech");

  const panels = Math.ceil((systemKw * 1000) / 540);
  const panelCost = panels * 28500;
  const inverterCost = systemKw * 22000;
  const batteryCost = systemType !== "on-grid" ? systemKw * 35000 : 0;
  const structureCost = systemKw * 5500;
  const wiringCost = systemKw * 3500;
  const laborCost = systemKw * 4000;
  const transportCost = 8000;
  const monitoringCost = 12000;
  const subtotal = panelCost + inverterCost + batteryCost + structureCost + wiringCost + laborCost + transportCost + monitoringCost;
  const tax = Math.round(subtotal * 0.17);
  const total = subtotal + tax;
  const monthlySavings = Math.round(systemKw * 3200);
  const annualSavings = monthlySavings * 12;
  const roiYears = (total / annualSavings).toFixed(1);

  const pkr = (n: number) =>
    "PKR " + n.toLocaleString("en-PK");

  const STEPS = ["Usage", "Property", "System Size", "Equipment", "Quotation"];

  const panelLabel = ({ jinko: "JinKo Solar", longi: "LONGi Green", canadian: "Canadian Solar", risen: "Risen Energy" } as Record<string, string>)[panelBrand] ?? panelBrand;
  const inverterLabel = ({ huawei: "Huawei", sungrow: "Sungrow", growatt: "Growatt", sofar: "Sofar Solar" } as Record<string, string>)[inverterBrand] ?? inverterBrand;
  const batteryLabel = ({ pylontech: "Pylontech", byd: "BYD Battery", deye: "Deye", hess: "HESS Energy" } as Record<string, string>)[batteryBrand] ?? batteryBrand;

  const roiData = Array.from({ length: 7 }, (_, i) => ({
    year: `Y${(i + 1) * 4 - 3}`,
    cumulative: Math.round(annualSavings * (i * 4 + 1) * (1 + i * 0.03)),
  }));

  return (
    <div className="min-h-screen bg-muted/40 pt-20 pb-16">
      <div className="max-w-2xl mx-auto px-4 sm:px-6">

        {/* Stepper */}
        <div className="mb-8 pt-4">
          <div className="flex items-center">
            {STEPS.map((label, i) => {
              const num = i + 1;
              const done = step > num;
              const active = step === num;
              return (
                <React.Fragment key={label}>
                  <div className="flex flex-col items-center">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200",
                      done ? "bg-primary text-primary-foreground" :
                      active ? "bg-primary text-primary-foreground ring-4 ring-primary/20" :
                      "bg-card border-2 border-border text-muted-foreground"
                    )}>
                      {done ? <CheckCircle size={14} /> : num}
                    </div>
                    <span className={cn("text-xs mt-1.5 font-medium hidden sm:block whitespace-nowrap", step >= num ? "text-foreground" : "text-muted-foreground")}>
                      {label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className="flex-1 h-0.5 mx-1.5 transition-all duration-300" style={{ background: step > num ? "var(--primary)" : "var(--border)" }} />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        <Card className="p-8">

          {/* ── Step 1: Usage ── */}
          {step === 1 && (
            <div>
              <h2 className="text-2xl font-extrabold text-foreground mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                What's your electricity usage?
              </h2>
              <p className="text-muted-foreground text-sm mb-7">Enter your monthly electricity bill or units consumed to get started.</p>

              <div className="flex rounded-xl overflow-hidden border border-border mb-6 w-fit">
                {(["bill", "units"] as const).map(m => (
                  <button key={m} onClick={() => setInputMode(m)}
                    className={cn("px-5 py-2 text-sm font-semibold transition-all", inputMode === m ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted")}>
                    {m === "bill" ? "Monthly Bill" : "Units (kWh)"}
                  </button>
                ))}
              </div>

              {inputMode === "bill" ? (
                <div className="space-y-5">
                  <TextInput label="Average Monthly Electricity Bill" type="number" value={bill} onChange={setBill} placeholder="25000" prefix="PKR" />
                  <div className="flex items-start gap-2.5 p-4 bg-amber-50 dark:bg-amber-900/20 rounded-xl border border-amber-200 dark:border-amber-700">
                    <Info size={14} className="text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-medium text-amber-700 dark:text-amber-400">
                        Estimated: ~{Math.round(Number(bill) / 70)} kWh/month
                      </p>
                      <p className="text-xs text-amber-600 dark:text-amber-500 mt-0.5">Based on average WAPDA rate of PKR 70/unit (Jul 2025)</p>
                    </div>
                  </div>
                </div>
              ) : (
                <TextInput label="Monthly Units Consumed" type="number" value={units} onChange={setUnits} placeholder="350" suffix="kWh/month" />
              )}

              <div className="mt-7 p-6 bg-gradient-to-br from-emerald-50 to-sky-50 dark:from-emerald-900/20 dark:to-sky-900/20 rounded-2xl border border-emerald-100 dark:border-emerald-800">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">Estimated annual consumption</p>
                <div className="text-5xl font-bold text-primary" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {(inputMode === "bill" ? Math.round(Number(bill) / 70) * 12 : Number(units) * 12).toLocaleString()}
                  <span className="text-2xl ml-1">kWh/yr</span>
                </div>
              </div>
            </div>
          )}

          {/* ── Step 2: Property ── */}
          {step === 2 && (
            <div>
              <h2 className="text-2xl font-extrabold text-foreground mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Tell us about your property
              </h2>
              <p className="text-muted-foreground text-sm mb-7">This helps us calculate the optimal panel layout and system configuration.</p>

              <div className="mb-6">
                <p className="text-sm font-semibold text-foreground mb-3">Property Type</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: "residential", label: "Residential", emoji: "🏠" },
                    { id: "commercial", label: "Commercial", emoji: "🏢" },
                    { id: "industrial", label: "Industrial", emoji: "🏭" },
                    { id: "agricultural", label: "Agricultural", emoji: "🌾" },
                  ].map(p => (
                    <button key={p.id} onClick={() => setProperty(p.id)}
                      className={cn("flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all", property === p.id ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-primary/40")}>
                      <span className="text-2xl">{p.emoji}</span>
                      <span className="text-xs font-semibold text-foreground">{p.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <p className="text-sm font-semibold text-foreground mb-3">Roof Type</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: "pitched", label: "Pitched/Sloped", emoji: "⛰️" },
                    { id: "flat", label: "Flat RCC", emoji: "🏗️" },
                    { id: "metal", label: "Metal Sheet", emoji: "⚡" },
                    { id: "rcc", label: "RCC Slab", emoji: "🧱" },
                  ].map(r => (
                    <button key={r.id} onClick={() => setRoof(r.id)}
                      className={cn("flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all", roof === r.id ? "border-primary bg-primary/5 shadow-sm" : "border-border hover:border-primary/40")}>
                      <span className="text-2xl">{r.emoji}</span>
                      <span className="text-xs font-semibold text-foreground text-center">{r.label}</span>
                    </button>
                  ))}
                </div>
              </div>
              <TextInput label="Property Address (Optional)" placeholder="Street, Area, City" />
            </div>
          )}

          {/* ── Step 3: System Size ── */}
          {step === 3 && (
            <div>
              <h2 className="text-2xl font-extrabold text-foreground mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Recommended System Size
              </h2>
              <p className="text-muted-foreground text-sm mb-7">Based on your usage profile we recommend the system below. Adjust to your preference.</p>

              <div className="text-center py-10 bg-gradient-to-br from-emerald-50 via-white to-sky-50 dark:from-gray-800 dark:via-gray-850 dark:to-gray-900 rounded-2xl mb-7 border border-border">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Recommended System Size</p>
                <div className="text-9xl font-extrabold text-primary leading-none" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {systemKw}
                </div>
                <div className="text-2xl font-bold text-foreground mt-2">kilowatt (kW)</div>
                <div className="text-sm text-muted-foreground mt-2">{panels} panels × 540W · {property} · {roof} roof</div>
              </div>

              <div className="mb-8">
                <div className="flex justify-between text-xs text-muted-foreground mb-2.5 font-medium">
                  <span>1 kW (Minimal)</span>
                  <span>Drag to adjust</span>
                  <span>100 kW (Industrial)</span>
                </div>
                <input type="range" min={1} max={100} step={0.5} value={systemKw}
                  onChange={e => setSystemKw(Number(e.target.value))}
                  className="w-full h-2 rounded-full appearance-none cursor-pointer accent-emerald-500"
                  style={{ background: `linear-gradient(to right, var(--primary) 0%, var(--primary) ${systemKw}%, var(--muted) ${systemKw}%, var(--muted) 100%)` }}
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: "Monthly Savings", value: pkr(monthlySavings), sub: "estimated", color: "text-emerald-600 dark:text-emerald-400" },
                  { label: "Annual Savings", value: pkr(annualSavings), sub: "at current rates", color: "text-sky-600 dark:text-sky-400" },
                  { label: "ROI Period", value: `${roiYears} yrs`, sub: "payback period", color: "text-amber-600 dark:text-amber-400" },
                ].map(item => (
                  <div key={item.label} className="text-center p-4 bg-muted/60 rounded-2xl border border-border">
                    <div className={cn("text-xl font-bold", item.color)} style={{ fontFamily: "'JetBrains Mono', monospace" }}>{item.value}</div>
                    <div className="text-xs font-semibold text-foreground mt-1">{item.label}</div>
                    <div className="text-xs text-muted-foreground">{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Step 4: Equipment ── */}
          {step === 4 && (
            <div>
              <h2 className="text-2xl font-extrabold text-foreground mb-1" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Choose Your Equipment
              </h2>
              <p className="text-muted-foreground text-sm mb-7">Select system type and preferred brand for each component.</p>

              <div className="mb-6">
                <p className="text-sm font-semibold text-foreground mb-3">System Type</p>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: "on-grid", label: "On-Grid", desc: "Grid-tied, export surplus", icon: <Globe size={20} />, color: "text-sky-500" },
                    { id: "off-grid", label: "Off-Grid", desc: "Fully independent", icon: <Battery size={20} />, color: "text-emerald-500" },
                    { id: "hybrid", label: "Hybrid", desc: "Grid + battery backup", icon: <Zap size={20} />, color: "text-amber-500" },
                  ].map(s => (
                    <button key={s.id} onClick={() => setSystemType(s.id)}
                      className={cn("flex flex-col items-start gap-1 p-4 rounded-xl border-2 transition-all text-left", systemType === s.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40")}>
                      <div className={cn("mb-1", s.color)}>{s.icon}</div>
                      <div className="font-bold text-sm text-foreground">{s.label}</div>
                      <div className="text-xs text-muted-foreground">{s.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {[
                { title: "Solar Panel Brand", options: [{ id: "jinko", label: "JinKo Solar", sub: "Tier 1" }, { id: "longi", label: "LONGi Green", sub: "Tier 1" }, { id: "canadian", label: "Canadian Solar", sub: "Tier 1" }, { id: "risen", label: "Risen Energy", sub: "Tier 1" }], value: panelBrand, set: setPanelBrand },
                { title: "Inverter Brand", options: [{ id: "huawei", label: "Huawei", sub: "Premium" }, { id: "sungrow", label: "Sungrow", sub: "Premium" }, { id: "growatt", label: "Growatt", sub: "Value" }, { id: "sofar", label: "Sofar Solar", sub: "Value" }], value: inverterBrand, set: setInverterBrand },
                ...(systemType !== "on-grid" ? [{ title: "Battery Brand", options: [{ id: "pylontech", label: "Pylontech", sub: "LFP" }, { id: "byd", label: "BYD Battery", sub: "LFP" }, { id: "deye", label: "Deye", sub: "LFP" }, { id: "hess", label: "HESS Energy", sub: "LFP" }], value: batteryBrand, set: setBatteryBrand }] : []),
              ].map(group => (
                <div key={group.title} className="mb-5">
                  <p className="text-sm font-semibold text-foreground mb-2.5">{group.title}</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {group.options.map(b => (
                      <button key={b.id} onClick={() => group.set(b.id)}
                        className={cn("p-3 rounded-xl border-2 transition-all text-left", group.value === b.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/40")}>
                        <div className="text-xs font-bold text-foreground">{b.label}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">{b.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── Step 5: Quotation ── */}
          {step === 5 && (
            <div>
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-extrabold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Your Solar Quotation</h2>
                  <p className="text-muted-foreground text-xs mt-1 font-mono">Quote #QT-2025-08471 · Valid 30 days</p>
                </div>
                <Badge variant="success">Ready</Badge>
              </div>

              {/* Focal Price */}
              <div className="bg-gradient-to-br from-gray-900 via-gray-850 to-gray-800 rounded-2xl p-7 mb-6 text-center border border-gray-700">
                <div className="text-gray-400 text-xs font-semibold uppercase tracking-wide mb-2">
                  {systemKw} kW {systemType.replace("-", " ")} · {panelLabel} Panels · {inverterLabel} Inverter
                </div>
                <div className="text-5xl sm:text-6xl font-extrabold text-white mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                  {pkr(total)}
                </div>
                <div className="text-gray-400 text-xs mb-5">Inclusive of all taxes (17% GST)</div>
                <div className="flex items-center justify-center gap-6 flex-wrap">
                  {[
                    { value: pkr(monthlySavings) + "/mo", label: "Monthly Savings", color: "text-emerald-400" },
                    { value: roiYears + " yrs", label: "Payback Period", color: "text-amber-400" },
                    { value: pkr(annualSavings * 25), label: "25-yr Savings", color: "text-sky-400" },
                  ].map((item, i) => (
                    <React.Fragment key={item.label}>
                      {i > 0 && <div className="w-px h-10 bg-gray-700 hidden sm:block" />}
                      <div className="text-center">
                        <div className={cn("font-bold text-lg", item.color)} style={{ fontFamily: "'JetBrains Mono', monospace" }}>{item.value}</div>
                        <div className="text-gray-500 text-xs mt-0.5">{item.label}</div>
                      </div>
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Itemized */}
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-3 text-sm uppercase tracking-wide">Itemized Breakdown</h3>
                <div className="rounded-xl border border-border overflow-hidden">
                  {[
                    { label: `Solar Panels — ${panels}× 540W ${panelLabel}`, amount: panelCost },
                    { label: `${systemKw} kW ${inverterLabel} Inverter`, amount: inverterCost },
                    ...(systemType !== "on-grid" ? [{ label: `Battery Bank — ${batteryLabel} LFP`, amount: batteryCost }] : []),
                    { label: "MS Galvanized Mounting Structure", amount: structureCost },
                    { label: "DC/AC Wiring & Balance of System", amount: wiringCost },
                    { label: "Installation Labor (certified team)", amount: laborCost },
                    { label: "Transport & Logistics", amount: transportCost },
                    { label: "Monitoring System (5-year license)", amount: monitoringCost },
                  ].map((item, i, arr) => (
                    <div key={item.label} className={cn("flex items-center justify-between px-4 py-2.5 text-sm", i < arr.length - 1 ? "border-b border-border" : "")}>
                      <span className="text-foreground">{item.label}</span>
                      <span className="font-medium text-foreground ml-4 shrink-0" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{pkr(item.amount)}</span>
                    </div>
                  ))}
                  <div className="border-t-2 border-border bg-muted/40">
                    <div className="flex justify-between px-4 py-2 text-sm text-muted-foreground">
                      <span>Subtotal</span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{pkr(subtotal)}</span>
                    </div>
                    <div className="flex justify-between px-4 py-2 text-sm text-muted-foreground">
                      <span>GST (17%)</span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace" }}>{pkr(tax)}</span>
                    </div>
                    <div className="flex justify-between px-4 py-3 bg-primary/5 border-t border-border">
                      <span className="font-bold text-foreground">Total</span>
                      <span className="font-extrabold text-primary text-lg" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{pkr(total)}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ROI Chart */}
              <div className="mb-6">
                <h3 className="font-bold text-foreground mb-3 text-sm uppercase tracking-wide">25-Year Cumulative Savings</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={roiData} margin={{ top: 5, right: 5, bottom: 0, left: 5 }}>
                      <defs>
                        <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10B981" stopOpacity={0.25} />
                          <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                      <XAxis dataKey="year" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                      <YAxis tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickFormatter={v => `${(v / 1000000).toFixed(1)}M`} width={42} />
                      <Tooltip
                        formatter={(v: number) => [`PKR ${(v / 1000).toFixed(0)}K`, "Cumulative Savings"]}
                        contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "12px" }}
                      />
                      <Area type="monotone" dataKey="cumulative" stroke="#10B981" strokeWidth={2.5} fill="url(#savGrad)" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Btn variant="primary" size="lg" className="flex-1">
                  <Download size={18} />
                  Download PDF Quote
                </Btn>
                <Btn variant="secondary" size="lg" className="flex-1">
                  <MessageCircle size={18} />
                  Share via WhatsApp
                </Btn>
              </div>
              <div className="mt-4 text-center">
                <button onClick={() => setView("dashboard")} className="text-sm text-primary hover:underline font-medium">
                  Save to My Dashboard →
                </button>
              </div>
            </div>
          )}

          {/* Prev / Next */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            <Btn variant="outline" onClick={() => step === 1 ? setView("landing") : setStep((step - 1) as QuoteStep)}>
              <ChevronLeft size={16} />
              {step === 1 ? "Back to Home" : "Previous"}
            </Btn>
            {step < 5 ? (
              <Btn variant="primary" onClick={() => setStep((step + 1) as QuoteStep)}>
                Continue
                <ChevronRight size={16} />
              </Btn>
            ) : (
              <Btn variant="primary" onClick={() => setView("dashboard")}>
                Save to Dashboard
                <ChevronRight size={16} />
              </Btn>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── Customer Dashboard ───────────────────────────────────────────────────────

function CustomerDashboard({ setView }: { setView: (v: View) => void }) {
  const [tab, setTab] = useState("quotes");

  const sidebarItems = [
    { key: "quotes", label: "My Quotations", icon: <FileText size={15} /> },
    { key: "orders", label: "Order Status", icon: <ClipboardList size={15} /> },
    { key: "documents", label: "Documents", icon: <Shield size={15} /> },
    { key: "support", label: "Support Chat", icon: <MessageCircle size={15} /> },
  ];

  const orderStages = [
    { key: "quoted", label: "Quoted", done: true, date: "14 Jul 2025" },
    { key: "approved", label: "Approved", done: true, date: "15 Jul 2025" },
    { key: "payment", label: "Payment", done: true, date: "16 Jul 2025" },
    { key: "installation", label: "Installation", done: false, active: true, date: "Est. 17–19 Jul" },
    { key: "commissioning", label: "Commissioning", done: false, date: "Pending" },
    { key: "complete", label: "Complete", done: false, date: "Pending" },
  ];

  return (
    <div className="min-h-screen bg-muted/30 flex pt-16">
      <aside className="hidden lg:flex flex-col w-60 bg-sidebar border-r border-sidebar-border fixed top-16 bottom-0 left-0 overflow-y-auto">
        <div className="p-5 flex-1">
          <div className="flex items-center gap-3 mb-8 mt-2">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
              <User size={17} className="text-white" />
            </div>
            <div>
              <div className="font-bold text-sidebar-foreground text-sm">Ahmed Hassan</div>
              <div className="text-xs text-sidebar-foreground/50">Residential Customer</div>
            </div>
          </div>
          {sidebarItems.map(item => (
            <button key={item.key} onClick={() => setTab(item.key)}
              className={cn(
                "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all mb-0.5",
                tab === item.key ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground"
              )}>
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 lg:ml-60 p-6 overflow-auto">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-7">
            <div>
              <h1 className="text-2xl font-extrabold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                {sidebarItems.find(s => s.key === tab)?.label}
              </h1>
              <p className="text-muted-foreground text-sm mt-0.5">Welcome back, Ahmed Hassan</p>
            </div>
            <button className="relative w-9 h-9 flex items-center justify-center rounded-xl hover:bg-muted text-muted-foreground transition-colors">
              <Bell size={17} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
            </button>
          </div>

          {/* Mobile tab bar */}
          <div className="lg:hidden flex gap-1 mb-6 overflow-x-auto pb-1">
            {sidebarItems.map(item => (
              <button key={item.key} onClick={() => setTab(item.key)}
                className={cn("flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold whitespace-nowrap transition-all", tab === item.key ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground")}>
                {item.icon}{item.label}
              </button>
            ))}
          </div>

          {/* Quotes Tab */}
          {tab === "quotes" && (
            <div className="space-y-4">
              {[
                { id: "QT-2025-08471", system: "10 kW Hybrid — JinKo + Huawei + Pylontech", total: 1234890, date: "14 Jul 2025", status: "Active", valid: "13 Aug 2025" },
                { id: "QT-2025-07832", system: "7 kW On-Grid — LONGi + Sungrow", total: 845600, date: "28 Jun 2025", status: "Expired", valid: "28 Jul 2025" },
                { id: "QT-2025-06129", system: "5 kW Hybrid — Canadian Solar + Growatt", total: 693810, date: "10 Jun 2025", status: "Converted", valid: "—" },
              ].map(q => (
                <Card key={q.id} className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-mono text-xs text-muted-foreground">{q.id}</span>
                        <Badge variant={q.status === "Active" ? "success" : q.status === "Converted" ? "info" : "muted"}>{q.status}</Badge>
                      </div>
                      <div className="font-bold text-foreground text-sm">{q.system}</div>
                      <div className="text-xs text-muted-foreground mt-1">Created {q.date} · Valid until {q.valid}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-extrabold text-primary" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                        PKR {q.total.toLocaleString()}
                      </div>
                      <div className="flex gap-2 mt-2 justify-end">
                        <Btn variant="outline" size="sm"><Download size={13} />PDF</Btn>
                        {q.status === "Active" && <Btn variant="primary" size="sm">Approve</Btn>}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
              <Btn variant="outline" onClick={() => setView("quote")} className="w-full">
                <Plus size={15} />
                Request New Quotation
              </Btn>
            </div>
          )}

          {/* Orders Tab */}
          {tab === "orders" && (
            <div className="space-y-5">
              <Card className="p-6">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-7">
                  <div>
                    <div className="font-bold text-foreground">Order #ORD-2025-01247</div>
                    <div className="text-sm text-muted-foreground mt-0.5">10 kW Hybrid System · DHA Phase 5, Lahore</div>
                  </div>
                  <Badge variant="warning">Installation In Progress</Badge>
                </div>

                <div className="relative pl-10">
                  <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-border" />
                  <div className="space-y-6">
                    {orderStages.map(stage => (
                      <div key={stage.key} className="relative">
                        <div className={cn(
                          "absolute -left-10 w-8 h-8 rounded-full flex items-center justify-center border-2 text-xs font-bold shrink-0 transition-all",
                          stage.done ? "bg-primary border-primary text-primary-foreground" :
                          stage.active ? "bg-amber-400 border-amber-400 text-white" :
                          "bg-card border-border text-muted-foreground"
                        )}>
                          {stage.done ? "✓" : stage.active ? "●" : "○"}
                        </div>
                        <div>
                          <div className={cn("font-semibold text-sm", stage.done || stage.active ? "text-foreground" : "text-muted-foreground")}>
                            {stage.label}
                          </div>
                          <div className={cn("text-xs mt-0.5", stage.active ? "text-amber-600 dark:text-amber-400 font-medium" : "text-muted-foreground")}>
                            {stage.date}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Card>

              <Card className="p-5">
                <h3 className="font-bold text-sm text-foreground mb-4">Installation Team</h3>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Wrench size={17} className="text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-foreground">Team Alpha · Lead: Asif Iqbal</div>
                    <div className="text-xs text-muted-foreground mt-0.5">4 certified technicians · Arriving 8:00 AM tomorrow</div>
                  </div>
                  <Btn variant="outline" size="sm"><Phone size={13} />Call Team</Btn>
                </div>
              </Card>
            </div>
          )}

          {/* Documents Tab */}
          {tab === "documents" && (
            <div className="space-y-3">
              {[
                { name: "System Warranty Certificate (25 yr)", icon: <Shield size={18} className="text-emerald-500" />, size: "1.2 MB", date: "15 Jul 2025" },
                { name: "Installation Completion Report", icon: <ClipboardList size={18} className="text-sky-500" />, size: "3.4 MB", date: "17 Jul 2025" },
                { name: "JinKo Solar Panel Datasheet", icon: <FileText size={18} className="text-amber-500" />, size: "890 KB", date: "14 Jul 2025" },
                { name: "Huawei Inverter Manual", icon: <FileText size={18} className="text-purple-500" />, size: "5.1 MB", date: "14 Jul 2025" },
                { name: "NEPRA Net Metering Certificate", icon: <Globe size={18} className="text-red-400" />, size: "Pending", date: "In Process" },
              ].map(doc => (
                <Card key={doc.name} className="flex items-center gap-4 p-4">
                  <div className="w-10 h-10 bg-muted rounded-xl flex items-center justify-center shrink-0">{doc.icon}</div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold text-sm text-foreground truncate">{doc.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">PDF · {doc.size} · {doc.date}</div>
                  </div>
                  <Btn variant="outline" size="sm"><Download size={13} /></Btn>
                </Card>
              ))}
            </div>
          )}

          {/* Support Tab */}
          {tab === "support" && (
            <Card className="flex flex-col h-[520px] overflow-hidden">
              <div className="p-4 border-b border-border flex items-center gap-3 shrink-0">
                <div className="w-9 h-9 bg-primary rounded-full flex items-center justify-center">
                  <MessageCircle size={15} className="text-white" />
                </div>
                <div>
                  <div className="font-bold text-sm text-foreground">SolarEdge Support</div>
                  <div className="flex items-center gap-1.5 text-xs text-emerald-500 font-medium">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                    Online · Avg reply: 5 min
                  </div>
                </div>
              </div>
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {[
                  { from: "support", text: "Hello Ahmed! How can we assist you with your solar installation today?" },
                  { from: "user", text: "Hi! I wanted to check the installation schedule for tomorrow. What time will the team arrive?" },
                  { from: "support", text: "Your installation team (Team Alpha) is scheduled to arrive at your DHA Lahore property at 8:00 AM tomorrow, July 17th. Lead technician Asif Iqbal will contact you 30 minutes before arrival." },
                  { from: "user", text: "Perfect, thank you! How long will the installation take?" },
                  { from: "support", text: "For your 10 kW hybrid system, expect 2–3 days. Day 1: Panel mounting & structure. Day 2: Wiring & inverter. Day 3: Testing, commissioning, and handover." },
                ].map((msg, i) => (
                  <div key={i} className={cn("flex", msg.from === "user" ? "justify-end" : "justify-start")}>
                    <div className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                      msg.from === "user" ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-muted text-foreground rounded-bl-sm"
                    )}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-border flex gap-2 shrink-0">
                <input type="text" placeholder="Type a message..." className="flex-1 bg-input-background border border-border rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 text-foreground" />
                <Btn variant="primary" size="sm"><Send size={14} /></Btn>
              </div>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── Sales CRM ────────────────────────────────────────────────────────────────

function SalesCRM() {
  const [selectedId, setSelectedId] = useState<string | null>("L003");
  const [crmTab, setCrmTab] = useState("pipeline");

  const columns = [
    { key: "new", label: "New", dot: "bg-gray-400", leads: CRM_LEADS.new },
    { key: "contacted", label: "Contacted", dot: "bg-sky-500", leads: CRM_LEADS.contacted },
    { key: "survey", label: "Site Survey", dot: "bg-amber-500", leads: CRM_LEADS.survey },
    { key: "quoted", label: "Quoted", dot: "bg-violet-500", leads: CRM_LEADS.quoted },
    { key: "negotiation", label: "Negotiation", dot: "bg-orange-500", leads: CRM_LEADS.negotiation },
    { key: "won", label: "Won ✓", dot: "bg-emerald-500", leads: CRM_LEADS.won },
    { key: "lost", label: "Lost", dot: "bg-red-400", leads: CRM_LEADS.lost },
  ];

  const allLeads = Object.values(CRM_LEADS).flat();
  const lead = allLeads.find(l => l.id === selectedId);

  return (
    <div className="min-h-screen bg-muted/30 pt-16 flex">
      {/* CRM Sidebar */}
      <aside className="hidden lg:flex flex-col w-52 bg-sidebar border-r border-sidebar-border fixed top-16 bottom-0 left-0">
        <div className="p-4 flex-1">
          <div className="text-xs font-bold text-sidebar-foreground/40 uppercase tracking-widest mb-4 mt-2 px-2">Sales CRM</div>
          {[
            { key: "pipeline", label: "Pipeline", icon: <LayoutDashboard size={14} /> },
            { key: "leads", label: "All Leads", icon: <Users size={14} /> },
            { key: "calendar", label: "Calendar", icon: <Calendar size={14} /> },
            { key: "reports", label: "Reports", icon: <BarChart2 size={14} /> },
          ].map(item => (
            <button key={item.key} onClick={() => setCrmTab(item.key)}
              className={cn("w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium mb-0.5 transition-all",
                crmTab === item.key ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground")}>
              {item.icon}
              {item.label}
            </button>
          ))}

          <div className="mt-auto pt-6 border-t border-sidebar-border mt-6">
            <div className="text-xs text-sidebar-foreground/40 uppercase tracking-widest mb-3 px-2 font-bold">Quick Stats</div>
            {[
              { label: "Open Leads", value: "131" },
              { label: "Won This Month", value: "12" },
              { label: "Conversion", value: "24.5%" },
            ].map(s => (
              <div key={s.label} className="flex justify-between items-center px-2 py-1.5 text-xs">
                <span className="text-sidebar-foreground/50">{s.label}</span>
                <span className="font-bold text-sidebar-foreground" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{s.value}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      <div className="flex-1 lg:ml-52 flex flex-col min-h-0">
        {/* Header */}
        <div className="px-5 py-4 border-b border-border bg-card shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-extrabold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Lead Pipeline</h1>
              <p className="text-xs text-muted-foreground mt-0.5">{allLeads.length} total leads · July 2025</p>
            </div>
            <div className="flex gap-2">
              <Btn variant="outline" size="sm"><Filter size={13} />Filter</Btn>
              <Btn variant="primary" size="sm"><Plus size={13} />Add Lead</Btn>
            </div>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Kanban */}
          <div className="flex-1 overflow-x-auto p-4">
            <div className="flex gap-3 h-full" style={{ minWidth: "max-content" }}>
              {columns.map(col => (
                <div key={col.key} className="w-56 flex flex-col">
                  <div className="flex items-center gap-1.5 mb-3 px-1">
                    <span className={cn("w-2 h-2 rounded-full shrink-0", col.dot)} />
                    <span className="text-xs font-bold text-foreground">{col.label}</span>
                    <span className="ml-auto text-xs text-muted-foreground bg-muted rounded-full px-1.5 py-0.5 font-mono">{col.leads.length}</span>
                  </div>
                  <div className="flex flex-col gap-2 overflow-y-auto">
                    {col.leads.map(l => (
                      <div key={l.id} onClick={() => setSelectedId(l.id)}
                        className={cn("bg-card rounded-xl border-2 p-3 cursor-pointer transition-all hover:shadow-md", selectedId === l.id ? "border-primary shadow-sm" : "border-border")}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-mono text-muted-foreground">{l.id}</span>
                          <span className={cn("text-xs font-bold", l.score >= 80 ? "text-emerald-600 dark:text-emerald-400" : l.score >= 60 ? "text-amber-600 dark:text-amber-400" : "text-red-500")}>
                            {l.score}
                          </span>
                        </div>
                        <div className="font-bold text-xs text-foreground mb-1">{l.name}</div>
                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                          <MapPin size={9} />{l.location}
                        </div>
                        <div className="text-xs text-emerald-600 dark:text-emerald-400 font-semibold mt-1.5">{l.bill}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lead Detail Panel */}
          {lead && (
            <div className="w-72 border-l border-border bg-card flex flex-col overflow-y-auto shrink-0">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <span className="font-bold text-sm text-foreground">Lead Detail</span>
                <button onClick={() => setSelectedId(null)} className="text-muted-foreground hover:text-foreground transition-colors">
                  <X size={15} />
                </button>
              </div>
              <div className="p-4 flex-1">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                    <User size={20} className="text-primary" />
                  </div>
                  <div>
                    <div className="font-bold text-foreground">{lead.name}</div>
                    <div className="text-xs text-muted-foreground font-mono">{lead.id}</div>
                  </div>
                </div>

                <div className="space-y-2.5 mb-5">
                  {[
                    { label: "Phone", value: lead.phone, icon: <Phone size={11} /> },
                    { label: "Location", value: lead.location, icon: <MapPin size={11} /> },
                    { label: "Avg. Bill", value: lead.bill, icon: <DollarSign size={11} /> },
                    { label: "Score", value: `${lead.score} / 100`, icon: <TrendingUp size={11} /> },
                  ].map(item => (
                    <div key={item.label} className="flex items-start gap-2 text-xs">
                      <span className="text-muted-foreground flex items-center gap-1 w-16 shrink-0 pt-0.5">{item.icon}{item.label}</span>
                      <span className="text-foreground font-semibold">{item.value}</span>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 mb-6">
                  <Btn variant="primary" size="sm" className="flex-1"><Phone size={13} />Call</Btn>
                  <Btn variant="secondary" size="sm" className="flex-1"><MessageCircle size={13} />WhatsApp</Btn>
                </div>

                <div>
                  <h4 className="font-bold text-xs text-foreground mb-3 uppercase tracking-wide">Activity Log</h4>
                  <div className="space-y-3">
                    {[
                      { time: "Today 10:30 AM", text: "Called — no answer, left voicemail", icon: <Phone size={11} className="text-sky-500" /> },
                      { time: "Yesterday 3:00 PM", text: "WhatsApp: sent brochure + quote summary", icon: <MessageCircle size={11} className="text-emerald-500" /> },
                      { time: "13 Jul 2025", text: "Lead created via website enquiry form", icon: <Plus size={11} className="text-gray-400" /> },
                    ].map((a, i) => (
                      <div key={i} className="flex gap-2">
                        <div className="w-5 h-5 bg-muted rounded-full flex items-center justify-center shrink-0 mt-0.5">{a.icon}</div>
                        <div>
                          <div className="text-xs text-foreground leading-snug">{a.text}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{a.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-4">
                  <input type="text" placeholder="Add a note..." className="w-full bg-input-background border border-border rounded-xl px-3 py-2 text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Admin Panel ──────────────────────────────────────────────────────────────

function AdminPanel() {
  const [page, setPage] = useState("dashboard");

  const sidebarItems = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={15} /> },
    { key: "products", label: "Products", icon: <Package size={15} /> },
    { key: "pricing", label: "Pricing Rules", icon: <DollarSign size={15} /> },
    { key: "leads", label: "Leads", icon: <Users size={15} /> },
    { key: "orders", label: "Orders", icon: <ClipboardList size={15} /> },
    { key: "users", label: "Users & Roles", icon: <Shield size={15} /> },
    { key: "reports", label: "Reports", icon: <BarChart2 size={15} /> },
    { key: "settings", label: "Settings", icon: <Settings size={15} /> },
  ];

  return (
    <div className="min-h-screen bg-muted/30 flex pt-16">
      <aside className="hidden lg:flex flex-col w-56 bg-sidebar border-r border-sidebar-border fixed top-16 bottom-0 left-0">
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="text-xs font-bold text-sidebar-foreground/40 uppercase tracking-widest mb-4 mt-2 px-2">Administration</div>
          {sidebarItems.map(item => (
            <button key={item.key} onClick={() => setPage(item.key)}
              className={cn("w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium mb-0.5 transition-all",
                page === item.key ? "bg-sidebar-primary text-sidebar-primary-foreground" : "text-sidebar-foreground/60 hover:bg-sidebar-accent hover:text-sidebar-foreground")}>
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>
      </aside>

      <main className="flex-1 lg:ml-56 p-6 overflow-auto">
        <div className="max-w-6xl mx-auto">

          {page === "dashboard" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                <div>
                  <h1 className="text-2xl font-extrabold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Admin Dashboard</h1>
                  <p className="text-sm text-muted-foreground mt-1">July 2025 business overview</p>
                </div>
                <Btn variant="outline" size="sm"><Download size={14} />Export Report</Btn>
              </div>

              {/* KPI cards */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { label: "Total Leads (Jul)", value: "147", change: "+18%", icon: <Users size={20} className="text-sky-600" />, bg: "bg-sky-50 dark:bg-sky-900/20", variant: "info" as BadgeVariant },
                  { label: "Conversion Rate", value: "24.5%", change: "+3.2%", icon: <TrendingUp size={20} className="text-emerald-600" />, bg: "bg-emerald-50 dark:bg-emerald-900/20", variant: "success" as BadgeVariant },
                  { label: "Revenue (Jul)", value: "PKR 4.5M", change: "+22%", icon: <DollarSign size={20} className="text-amber-600" />, bg: "bg-amber-50 dark:bg-amber-900/20", variant: "warning" as BadgeVariant },
                  { label: "Top Package", value: "10 kW Hybrid", change: "42% share", icon: <Award size={20} className="text-violet-600" />, bg: "bg-violet-50 dark:bg-violet-900/20", variant: "default" as BadgeVariant },
                ].map(card => (
                  <Card key={card.label} className="p-5">
                    <div className="flex items-start justify-between mb-4">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", card.bg)}>{card.icon}</div>
                      <Badge variant={card.variant}>{card.change}</Badge>
                    </div>
                    <div className="text-2xl font-extrabold text-foreground mb-1" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{card.value}</div>
                    <div className="text-xs text-muted-foreground">{card.label}</div>
                  </Card>
                ))}
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-5">
                <Card className="col-span-1 lg:col-span-2 p-6">
                  <h3 className="font-bold text-foreground mb-5">Monthly Revenue & Lead Volume</h3>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={MONTHLY_REVENUE} barGap={4}>
                        <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                        <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} />
                        <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} tickFormatter={v => `${(v / 1000000).toFixed(1)}M`} width={38} />
                        <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "var(--muted-foreground)" }} width={28} />
                        <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "12px" }} />
                        <Bar yAxisId="left" dataKey="revenue" fill="#10B981" radius={[4, 4, 0, 0]} name="Revenue (PKR)" />
                        <Bar yAxisId="right" dataKey="leads" fill="#0EA5E9" radius={[4, 4, 0, 0]} name="Leads" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="font-bold text-foreground mb-5">Pipeline Stages</h3>
                  <div className="h-40">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={PIPELINE_PIE} cx="50%" cy="50%" innerRadius={42} outerRadius={68} dataKey="value" paddingAngle={3}>
                          {PIPELINE_PIE.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                        </Pie>
                        <Tooltip contentStyle={{ background: "var(--card)", border: "1px solid var(--border)", borderRadius: "12px", fontSize: "12px" }} />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-1.5 mt-2">
                    {PIPELINE_PIE.map(d => (
                      <div key={d.name} className="flex items-center gap-2 text-xs">
                        <span className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color }} />
                        <span className="text-muted-foreground flex-1">{d.name}</span>
                        <span className="font-bold text-foreground" style={{ fontFamily: "'JetBrains Mono', monospace" }}>{d.value}</span>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {page === "products" && (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h1 className="text-2xl font-extrabold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Product Catalog</h1>
                <div className="flex gap-2">
                  <Btn variant="outline" size="sm"><Filter size={13} />Filter</Btn>
                  <Btn variant="primary" size="sm"><Plus size={13} />Add Product</Btn>
                </div>
              </div>
              <Card className="overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-max">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        {["SKU", "Product", "Category", "Spec", "Unit Price", "Stock", "Status", ""].map(h => (
                          <th key={h} className="text-left text-xs font-bold text-muted-foreground px-4 py-3 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        { sku: "PNL-540-JK", name: "JinKo Tiger Neo 540W", cat: "Panel", spec: "540W Mono", price: "PKR 28,500", stock: 450, status: "In Stock" },
                        { sku: "PNL-545-LG", name: "LONGi HiMo 6 545W", cat: "Panel", spec: "545W Mono", price: "PKR 29,200", stock: 320, status: "In Stock" },
                        { sku: "INV-5K-HW", name: "Huawei SUN2000 5KTL", cat: "Inverter", spec: "5 kW Hybrid", price: "PKR 105,000", stock: 28, status: "Low Stock" },
                        { sku: "INV-10K-SG", name: "Sungrow SG10RT", cat: "Inverter", spec: "10 kW 3-phase", price: "PKR 198,000", stock: 15, status: "Low Stock" },
                        { sku: "BAT-48V-PT", name: "Pylontech US3000C 48V", cat: "Battery", spec: "3.55 kWh LFP", price: "PKR 85,000", stock: 42, status: "In Stock" },
                        { sku: "STR-MSG-01", name: "MS Galvanized Structure", cat: "BOS", spec: "Per kW", price: "PKR 5,500/kW", stock: 200, status: "In Stock" },
                      ].map(p => (
                        <tr key={p.sku} className="border-b border-border hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3 font-mono text-xs text-muted-foreground whitespace-nowrap">{p.sku}</td>
                          <td className="px-4 py-3 font-semibold text-sm text-foreground whitespace-nowrap">{p.name}</td>
                          <td className="px-4 py-3"><Badge variant="muted">{p.cat}</Badge></td>
                          <td className="px-4 py-3 text-xs text-muted-foreground whitespace-nowrap">{p.spec}</td>
                          <td className="px-4 py-3 font-mono text-sm font-bold text-foreground whitespace-nowrap">{p.price}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{p.stock}</td>
                          <td className="px-4 py-3">
                            <Badge variant={p.status === "In Stock" ? "success" : "warning"}>{p.status}</Badge>
                          </td>
                          <td className="px-4 py-3">
                            <button className="text-muted-foreground hover:text-foreground transition-colors"><Edit size={13} /></button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </div>
          )}

          {page === "pricing" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-extrabold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Pricing Rules</h1>
                <Btn variant="primary" size="sm"><Plus size={13} />Add Rule</Btn>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                <Card className="p-6">
                  <h3 className="font-bold text-foreground mb-1">Per-Watt Pricing Tiers</h3>
                  <p className="text-xs text-muted-foreground mb-5">Base price per watt by system size and category</p>
                  <div className="space-y-1">
                    {[
                      { range: "1–5 kW (Residential)", rate: "PKR 175/W", pct: 80 },
                      { range: "5–10 kW (Residential+)", rate: "PKR 165/W", pct: 65 },
                      { range: "10–30 kW (Commercial)", rate: "PKR 155/W", pct: 55 },
                      { range: "30–100 kW (Industrial)", rate: "PKR 145/W", pct: 45 },
                      { range: ">100 kW (Utility)", rate: "PKR 135/W", pct: 30 },
                    ].map(rule => (
                      <div key={rule.range} className="flex items-center gap-3 py-2.5 border-b border-border last:border-0">
                        <div className="flex-1">
                          <div className="text-sm text-foreground font-medium">{rule.range}</div>
                          <div className="h-1.5 bg-muted rounded-full mt-1.5 overflow-hidden">
                            <div className="h-full bg-primary rounded-full" style={{ width: `${rule.pct}%` }} />
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-sm font-bold text-primary">{rule.rate}</span>
                          <button className="text-muted-foreground hover:text-foreground"><Edit size={12} /></button>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
                <Card className="p-6">
                  <h3 className="font-bold text-foreground mb-1">Discount & Promo Rules</h3>
                  <p className="text-xs text-muted-foreground mb-5">Conditional discounts applied to base quote</p>
                  <div className="space-y-2">
                    {[
                      { name: "Referral Discount", value: "5%", cond: "When customer refers a new lead", active: true },
                      { name: "Early Full Payment", value: "3%", cond: "Full upfront payment within 7 days", active: true },
                      { name: "Seasonal (Jul–Aug)", value: "8%", cond: "Auto-applied during peak season", active: true },
                      { name: "Corporate Volume", value: "10%", cond: "5+ systems same organization", active: false },
                    ].map(d => (
                      <div key={d.name} className="flex items-start justify-between p-3 bg-muted/50 rounded-xl gap-3">
                        <div className="flex-1">
                          <div className="text-sm font-semibold text-foreground">{d.name}</div>
                          <div className="text-xs text-muted-foreground mt-0.5">{d.cond}</div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <Badge variant={d.active ? "warning" : "muted"}>{d.value} off</Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          )}

          {["leads", "orders", "users", "reports", "settings"].includes(page) && (
            <div className="flex flex-col items-center justify-center h-64 text-center">
              <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mb-4 text-muted-foreground">
                {sidebarItems.find(i => i.key === page)?.icon}
              </div>
              <h2 className="text-xl font-bold text-foreground mb-2 capitalize" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>{page}</h2>
              <p className="text-muted-foreground text-sm max-w-xs">This section is fully functional in the production build. Navigate to another section to explore the demo.</p>
              <Btn variant="outline" size="sm" className="mt-4" onClick={() => setPage("dashboard")}>← Back to Dashboard</Btn>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

// ─── Technician Mobile View ───────────────────────────────────────────────────

function TechnicianView() {
  const [activeJob, setActiveJob] = useState(0);
  const [checklist, setChecklist] = useState([true, true, true, false, false, false, false, false]);

  const jobs = [
    { id: "J-741", customer: "Ahmed Hassan", address: "12-B DHA Phase 5, Lahore", time: "8:00 AM", system: "10 kW Hybrid", status: "In Progress" },
    { id: "J-742", customer: "Nadia Akhtar", address: "F-7/3, Islamabad", time: "2:00 PM", system: "7 kW On-Grid", status: "Scheduled" },
  ];

  const checklistItems = [
    "Site safety check completed",
    "Tools & materials inventory verified",
    "Structure mounting complete",
    "Panels installed on structure",
    "DC wiring done & labeled",
    "Inverter installed & AC connected",
    "System powered on & tested",
    "Customer handover & training",
  ];

  const doneCount = checklist.filter(Boolean).length;

  return (
    <div className="min-h-screen bg-muted/30 pt-16 pb-10">
      <div className="max-w-sm mx-auto px-4">

        {/* Tech profile */}
        <div className="py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-md">
              <Wrench size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="font-extrabold text-foreground" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>Asif Iqbal</div>
              <div className="text-xs text-muted-foreground">Field Technician · Team Alpha</div>
            </div>
            <Badge variant="success">On Duty</Badge>
          </div>
        </div>

        {/* Today's Jobs */}
        <div className="mb-5">
          <h2 className="font-bold text-foreground mb-3 flex items-center gap-2 text-sm">
            <Calendar size={15} className="text-primary" />
            Today's Schedule — 17 Jul 2025
          </h2>
          <div className="space-y-3">
            {jobs.map((job, i) => (
              <div key={job.id} onClick={() => setActiveJob(i)}
                className={cn("bg-card rounded-2xl border-2 p-4 cursor-pointer transition-all", activeJob === i ? "border-primary shadow-md" : "border-border")}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-muted-foreground">{job.id}</span>
                  <Badge variant={job.status === "In Progress" ? "warning" : "info"}>{job.status}</Badge>
                </div>
                <div className="font-bold text-foreground text-sm">{job.customer}</div>
                <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1"><MapPin size={10} />{job.address}</div>
                <div className="flex items-center justify-between mt-2.5">
                  <div className="text-xs text-primary font-semibold flex items-center gap-1"><Clock size={11} />{job.time}</div>
                  <div className="text-xs text-muted-foreground">{job.system}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Checklist */}
        <Card className="p-5 mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-foreground text-sm flex items-center gap-2">
              <ClipboardList size={15} className="text-primary" />
              Installation Checklist
            </h3>
            <span className="text-xs font-mono font-bold text-primary">{doneCount}/{checklistItems.length}</span>
          </div>
          <div className="h-1.5 bg-muted rounded-full mb-4 overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${(doneCount / checklistItems.length) * 100}%` }} />
          </div>
          <div className="space-y-1.5">
            {checklistItems.map((item, i) => (
              <button key={i} onClick={() => { const n = [...checklist]; n[i] = !n[i]; setChecklist(n); }}
                className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-muted transition-all text-left">
                <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all", checklist[i] ? "bg-primary border-primary" : "border-border")}>
                  {checklist[i] && <CheckCircle size={12} className="text-primary-foreground" />}
                </div>
                <span className={cn("text-xs leading-snug", checklist[i] ? "text-muted-foreground line-through" : "text-foreground font-medium")}>
                  {item}
                </span>
              </button>
            ))}
          </div>
        </Card>

        {/* Photo Upload */}
        <Card className="p-5 mb-5">
          <h3 className="font-bold text-foreground text-sm flex items-center gap-2 mb-4">
            <Camera size={15} className="text-primary" />
            Site Documentation
          </h3>
          <div className="grid grid-cols-3 gap-2 mb-3">
            {[
              { label: "Before", src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=120&h=90&fit=crop&auto=format" },
              { label: "During", src: "https://images.unsplash.com/photo-1566093097221-ac2335b09e70?w=120&h=90&fit=crop&auto=format" },
              { label: "After", src: null },
            ].map(photo => (
              <div key={photo.label} className={cn("aspect-square rounded-xl overflow-hidden bg-muted border-2 flex items-center justify-center relative", photo.src ? "border-border" : "border-dashed border-border")}>
                {photo.src ? (
                  <>
                    <img src={photo.src} alt={photo.label} className="w-full h-full object-cover" />
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs text-center py-0.5">{photo.label}</div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    <Upload size={18} className="text-muted-foreground" />
                    <span className="text-xs text-muted-foreground">{photo.label}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
          <Btn variant="outline" size="sm" className="w-full">
            <Camera size={14} />
            Capture Photo
          </Btn>
        </Card>

        {/* Milestone Tracker */}
        <Card className="p-5">
          <h3 className="font-bold text-foreground text-sm flex items-center gap-2 mb-5">
            <TrendingUp size={15} className="text-primary" />
            Milestone Tracker
          </h3>
          <div className="space-y-4">
            {[
              { label: "Site Survey & Safety Check", done: true, time: "8:30 AM" },
              { label: "Structure & Mounting Installed", done: true, time: "10:15 AM" },
              { label: "Solar Panels Mounted", done: false, active: true, time: "In Progress" },
              { label: "Wiring & AC Connection", done: false, time: "Pending" },
              { label: "Testing & Commissioning", done: false, time: "Pending" },
            ].map((m, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0",
                  m.done ? "bg-primary text-primary-foreground" :
                  (m as any).active ? "bg-amber-400 text-white" :
                  "bg-muted text-muted-foreground border border-border"
                )}>
                  {m.done ? "✓" : i + 1}
                </div>
                <div className="flex-1">
                  <div className={cn("text-xs font-semibold", m.done ? "text-foreground" : (m as any).active ? "text-amber-600 dark:text-amber-400" : "text-muted-foreground")}>
                    {m.label}
                  </div>
                </div>
                <div className="text-xs text-muted-foreground shrink-0 font-mono">{m.time}</div>
              </div>
            ))}
          </div>
          <Btn variant="primary" size="lg" className="w-full mt-6">
            <CheckCircle size={16} />
            Mark Next Milestone
          </Btn>
        </Card>
      </div>
    </div>
  );
}

// ─── App Root ─────────────────────────────────────────────────────────────────

export default function App() {
  const [view, setView] = useState<View>("landing");
  const [dark, setDark] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigate = (v: View) => { setView(v); setMobileOpen(false); window.scrollTo(0, 0); };

  return (
    <div className={cn("min-h-screen", dark && "dark")} style={{ fontFamily: "'Inter', sans-serif" }}>
      <Nav view={view} setView={navigate} dark={dark} setDark={setDark} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />
      {view === "landing" && <LandingPage setView={navigate} />}
      {view === "quote" && <QuoteFlow setView={navigate} />}
      {view === "dashboard" && <CustomerDashboard setView={navigate} />}
      {view === "crm" && <SalesCRM />}
      {view === "admin" && <AdminPanel />}
      {view === "technician" && <TechnicianView />}
    </div>
  );
}
