import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  Ship, 
  Plane, 
  Truck, 
  Warehouse, 
  ShieldCheck, 
  CheckCircle2, 
  Zap, 
  Clock, 
  DollarSign, 
  Check, 
  Eye, 
  Activity, 
  TrendingUp, 
  Maximize2, 
  Server, 
  Database, 
  Layers, 
  ArrowRight, 
  Bot, 
  Cpu,
  Boxes,
  FileSpreadsheet
} from "lucide-react";
import logo from "@/assets/logo.png";

const Platforms = () => {
  const integrationSystems = [
    { name: "ERP", icon: Database, desc: "Enterprise Resource Planning systems" },
    { name: "Transportation Management System (TMS)", icon: Truck, desc: "Route optimization & carrier tracking" },
    { name: "Warehouse Management System (WMS)", icon: Warehouse, desc: "Inventory control & storage logistics" },
    { name: "Customs Software", icon: ShieldCheck, desc: "Brokerage entry & compliance portals" }
  ];

  const businessImpacts = [
    {
      title: "Processing Turnaround Time (TAT)",
      description: "Reduce manual effort and accelerate operational workflows.",
      metric: "Up to 40% Faster Processing",
      icon: Clock,
      color: "text-blue-500",
      bg: "bg-blue-50",
      border: "border-blue-100"
    },
    {
      title: "Operational Productivity",
      description: "Empower your existing team with AI-assisted operations and intelligent automation.",
      metric: "Up to 50% Higher Productivity",
      icon: Zap,
      color: "text-amber-500",
      bg: "bg-amber-50",
      border: "border-amber-100"
    },
    {
      title: "Operational Cost & Accuracy",
      description: "Lower operational costs while improving processing accuracy and compliance.",
      metric: "Up to 30% Lower Cost",
      metricSecondary: "98%+ Accuracy",
      icon: CheckCircle2,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
      border: "border-emerald-100"
    }
  ];

  const whyChooseLogiCopilot = [
    "Works with your existing ERP, TMS, WMS & Customs systems",
    "Automates repetitive operational tasks",
    "AI-powered assistance for operations teams",
    "Reduces processing turnaround time (TAT)",
    "Increases operational productivity",
    "Lowers operational costs",
    "Improves operational accuracy & compliance"
  ];

  const solutionModules = [
    { name: "Customs Clearance", icon: ShieldCheck },
    { name: "Freight Forwarding", icon: Layers },
    { name: "Air Freight Operations", icon: Plane },
    { name: "Ocean Freight Operations", icon: Ship },
    { name: "Full Truck Load (FTL)", icon: Truck },
    { name: "Warehouse Operations", icon: Warehouse },
    { name: "Transport Operations", icon: Boxes }
  ];

  const enterprisePillars = [
    {
      title: "Intelligent Automation",
      desc: "Automate routine operational processes with AI.",
      icon: Bot,
      color: "from-blue-500 to-indigo-600"
    },
    {
      title: "Real-Time Visibility",
      desc: "Monitor operations and receive actionable insights.",
      icon: Eye,
      color: "from-purple-500 to-pink-600"
    },
    {
      title: "Continuous Improvement",
      desc: "AI learns and improves operational efficiency over time.",
      icon: TrendingUp,
      color: "from-emerald-500 to-teal-600"
    },
    {
      title: "Enterprise Scale",
      desc: "Deploy across multiple branches, teams, and business units.",
      icon: Maximize2,
      color: "from-orange-500 to-amber-600"
    }
  ];

  return (
    <div className="min-h-screen pt-16 bg-slate-50 text-slate-900 font-sans selection:bg-[#3c59e7] selection:text-white">
      
      {/* 1. HERO SECTION */}
      <section className="bg-gradient-to-b from-slate-50 to-white pt-20 pb-20 relative overflow-hidden border-b border-slate-100">
        {/* Background blobs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headings */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100/50 shadow-inner">
                  <span className="flex h-2 w-2 rounded-full bg-[#3c59e7] animate-pulse" />
                  <span className="text-xs font-extrabold text-[#3c59e7] tracking-wider uppercase">
                    AI Platforms
                  </span>
                </div>
                
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                  LogiCopilot
                </h1>
                <p className="text-lg md:text-xl font-bold text-[#3c59e7]">
                  The AI Operations Copilot for Logistics
                </p>
                <div className="w-16 h-1.5 bg-[#3c59e7] rounded-full" />
              </motion.div>

              {/* Sub-features animation */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="flex flex-wrap gap-3 pt-2"
              >
                {["Smarter Operations", "Faster Results", "Lower Costs"].map((text, i) => (
                  <span key={i} className="text-xs font-extrabold tracking-wider uppercase bg-slate-100 border border-slate-200/60 px-3.5 py-1.5 rounded-full text-slate-700 shadow-sm">
                    {text}
                  </span>
                ))}
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base text-slate-650 leading-relaxed max-w-xl"
              >
                LogiCopilot is the AI layer that sits on top of your existing logistics systems to automate operations, assist your teams, and continuously improve business performance.
              </motion.p>
            </div>

            {/* Right Column: Key Intro Info */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-5"
            >
              <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-200/80 border-l-4 border-l-[#3c59e7] p-8 rounded-3xl shadow-xl space-y-6">
                <p className="text-slate-700 text-sm md:text-base leading-relaxed text-left font-medium">
                  Unlike traditional software implementations, <span className="font-extrabold text-slate-900">LogiCopilot works alongside your existing ERP, TMS, WMS, and Customs systems</span>—helping your teams work faster, smarter, and more accurately without replacing your current software.
                </p>
                <div className="pt-2">
                  <Button className="w-full bg-[#3c59e7] hover:bg-[#2d48d6] text-white font-bold h-12 shadow-md" asChild>
                    <Link to="/automation-opportunities">
                      Request a Demo <ArrowRight className="ml-2 w-4 h-4" />
                    </Link>
                  </Button>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. WORKS WITH YOUR EXISTING SYSTEMS */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              Works With Your Existing Systems
            </h2>
            <div className="w-24 h-1 bg-[#3c59e7] mx-auto rounded-full" />
            <p className="text-slate-600 text-sm font-medium pt-2 max-w-xl mx-auto">
              LogiCopilot seamlessly integrates with your existing technology stack.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {integrationSystems.map((sys, idx) => {
              const Icon = sys.icon;
              return (
                <AnimatedSection key={sys.name} delay={idx * 0.1}>
                  <div className="group border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-[#3c59e7]/30 hover:shadow-xl rounded-2xl p-6 transition-all duration-300 h-full flex flex-col justify-between">
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-[#3c59e7] group-hover:scale-110 transition-transform duration-350 shadow-inner">
                        <Icon size={22} />
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">{sys.name}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{sys.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block bg-indigo-50/80 border border-indigo-100/50 text-[#3c59e7] font-extrabold text-xs px-6 py-2.5 rounded-full shadow-sm tracking-wider uppercase">
              No replacement. Just intelligence.
            </div>
          </div>
        </div>
      </section>

      {/* 3. MEASURABLE BUSINESS IMPACT */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              Measurable Business Impact
            </h2>
            <div className="w-24 h-1 bg-[#3c59e7] mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {businessImpacts.map((impact, idx) => {
              const Icon = impact.icon;
              return (
                <AnimatedSection key={impact.title} delay={idx * 0.1}>
                  <Card className="hover:shadow-2xl hover:border-primary/20 transition-all duration-300 border border-slate-200/80 bg-white rounded-3xl h-full flex flex-col justify-between overflow-hidden">
                    <CardContent className="p-8 space-y-6 flex flex-col justify-between h-full">
                      <div className="space-y-4">
                        <div className={`w-12 h-12 rounded-2xl ${impact.bg} border ${impact.border} flex items-center justify-center ${impact.color} shadow-inner`}>
                          <Icon size={22} />
                        </div>
                        <h3 className="font-extrabold text-slate-900 text-sm tracking-wide">
                          {impact.title}
                        </h3>
                        <p className="text-slate-500 text-xs leading-relaxed">
                          {impact.description}
                        </p>
                      </div>

                      <div className="pt-6 border-t border-slate-100 space-y-2 mt-4">
                        <div className={`text-2xl font-black ${impact.color}`}>
                          {impact.metric}
                        </div>
                        {impact.metricSecondary && (
                          <div className={`text-lg font-black ${impact.color}`}>
                            {impact.metricSecondary}
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE LOGICOPILOT? & SOLUTION MODULES */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Why Choose */}
            <div className="lg:col-span-6 space-y-8">
              <div className="bg-[#3c59e7] text-white py-3 px-6 rounded-xl font-bold tracking-wider text-sm inline-block w-full text-center md:text-left shadow-sm">
                WHY CHOOSE LOGICOPILOT?
              </div>

              <div className="space-y-4">
                {whyChooseLogiCopilot.map((benefit, idx) => (
                  <AnimatedSection key={idx} delay={idx * 0.05} className="flex items-center gap-3 text-slate-700 text-xs font-semibold">
                    <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center flex-shrink-0 shadow-inner">
                      <Check size={12} className="stroke-[3]" />
                    </div>
                    <span>{benefit}</span>
                  </AnimatedSection>
                ))}
              </div>
            </div>

            {/* Right Column: Solution Modules */}
            <div className="lg:col-span-6 space-y-8">
              <div className="bg-[#3c59e7] text-white py-3 px-6 rounded-xl font-bold tracking-wider text-sm inline-block w-full text-center md:text-left shadow-sm">
                BUILT FOR EVERY LOGISTICS OPERATION
              </div>

              <div className="space-y-4">
                <p className="text-slate-650 text-xs leading-relaxed font-semibold">
                  LogiCopilot is a configurable AI platform that supports multiple logistics operations through specialized AI solution modules.
                </p>

                <div className="grid sm:grid-cols-2 gap-3.5 pt-2">
                  {solutionModules.map((mod, idx) => {
                    const Icon = mod.icon;
                    return (
                      <div key={mod.name} className="flex items-center gap-3 p-3 bg-slate-50 border border-slate-200/60 rounded-xl hover:shadow-md transition-all">
                        <div className="w-8 h-8 rounded-lg bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-[#3c59e7] flex-shrink-0">
                          <Icon size={16} />
                        </div>
                        <span className="text-xs font-bold text-slate-800">{mod.name}</span>
                      </div>
                    );
                  })}
                </div>

                <p className="text-[11px] text-slate-400 font-semibold leading-relaxed pt-2">
                  Each solution works on the same LogiCopilot platform, allowing logistics companies to deploy AI across different operational functions while maintaining a single, integrated experience.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. ENTERPRISE AI PILLARS */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 space-y-3">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              Enterprise AI Platform
            </h2>
            <div className="w-24 h-1 bg-[#3c59e7] mx-auto rounded-full" />
            <p className="text-slate-600 text-sm font-medium pt-2 max-w-2xl mx-auto">
              LogiCopilot continuously learns from your operations to automate repetitive tasks, provide real-time operational assistance, and help your teams make better decisions.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {enterprisePillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <AnimatedSection key={pillar.title} delay={idx * 0.1}>
                  <div className="relative group bg-white border border-slate-150 rounded-2xl p-6 flex flex-col justify-between h-full shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#3c59e7] to-indigo-600" />
                    
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100/50 flex items-center justify-center text-[#3c59e7] group-hover:rotate-6 transition-transform">
                        <Icon size={22} />
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider">{pillar.title}</h3>
                      <p className="text-slate-500 text-xs leading-relaxed">{pillar.desc}</p>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. DUAL CTA GRADIENT BANNER */}
      <section className="container mx-auto px-4 py-12 max-w-6xl">
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-800 grid md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800/80">
          
          {/* Left Column: Text */}
          <div className="space-y-4 pr-0 md:pr-8">
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white leading-tight uppercase">
              Automate More. <br />
              Process Faster. <br />
              Scale Smarter.
            </h2>
            <p className="text-slate-350 text-xs md:text-sm leading-relaxed pt-2">
              LogiCopilot is your AI partner for modern logistics operations—helping your business improve productivity, reduce costs, and scale efficiently while leveraging the systems you already have.
            </p>
          </div>

          {/* Right Column: Actions */}
          <div className="space-y-6 pt-6 md:pt-0 pl-0 md:pl-8 flex flex-col justify-center">
            <p className="text-indigo-400 font-bold text-sm tracking-wider uppercase">
              READY TO INTRODUCE LOGICOPILOT TO YOUR OPERATIONS?
            </p>
            <div>
              <Button className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white font-bold h-12 px-8" asChild>
                <Link to="/automation-opportunities">
                  Book a Free Consultation
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* 7. BRAGGING FOOTER / LOGO DETAILS */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5 justify-center md:justify-start">
                <div className="w-8 h-8 flex items-center justify-center">
                  <img src={logo} alt="WorkBooster AI" className="w-full h-full object-contain" />
                </div>
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">
                  WorkBooster<span className="text-[#3c59e7]">AI</span>
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Logistics Intelligence. Accelerated.
              </p>
            </div>
            
            <div className="flex gap-6 text-xs text-slate-500 font-semibold">
              <Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link>
              <span>•</span>
              <Link to="/solutions/ai-consulting" className="hover:text-primary transition-colors">AI Business Assessment</Link>
              <span>•</span>
              <Link to="/about" className="hover:text-primary transition-colors">Our Story</Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Platforms;
