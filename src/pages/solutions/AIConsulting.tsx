import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { 
  TrendingUp, 
  DollarSign, 
  Zap, 
  Users, 
  Trophy, 
  Clock, 
  Smile, 
  Search, 
  Target, 
  Map, 
  Rocket, 
  Check, 
  Mail, 
  Phone, 
  MapPin, 
  Globe,
  ArrowRight
} from "lucide-react";
import logo from "@/assets/logo.png";
import heroImage from "@/assets/business_assessment_hero.png";
import workflowImage from "@/assets/service-workflow.jpg";

const AIConsulting = () => {
  const reasons = [
    {
      num: "01",
      title: "INCREASE REVENUE",
      desc: "Discover new opportunities, improve sales, and create new products and services with AI-powered insights and automation.",
      icon: TrendingUp,
      color: "text-emerald-500",
      bg: "bg-emerald-50",
      hoverBg: "hover:bg-emerald-500/[0.02]",
      hoverBorder: "hover:border-emerald-500/20",
      shadowColor: "hover:shadow-emerald-500/5"
    },
    {
      num: "02",
      title: "REDUCE COSTS",
      desc: "Identify inefficiencies and automate repetitive work to lower operating costs and improve your bottom line.",
      icon: DollarSign,
      color: "text-orange-500",
      bg: "bg-orange-50",
      hoverBg: "hover:bg-orange-500/[0.02]",
      hoverBorder: "hover:border-orange-500/20",
      shadowColor: "hover:shadow-orange-500/5"
    },
    {
      num: "03",
      title: "IMPROVE PRODUCTIVITY",
      desc: "Empower your team to accomplish more in less time by streamlining processes and reducing manual work.",
      icon: Zap,
      color: "text-blue-500",
      bg: "bg-blue-50",
      hoverBg: "hover:bg-blue-500/[0.02]",
      hoverBorder: "hover:border-blue-500/20",
      shadowColor: "hover:shadow-blue-500/5"
    },
    {
      num: "04",
      title: "ENHANCE CUSTOMER EXPERIENCE",
      desc: "Deliver faster responses, personalized experiences, and higher satisfaction across every customer touchpoint.",
      icon: Users,
      color: "text-purple-500",
      bg: "bg-purple-50",
      hoverBg: "hover:bg-purple-500/[0.02]",
      hoverBorder: "hover:border-purple-500/20",
      shadowColor: "hover:shadow-purple-500/5"
    },
    {
      num: "05",
      title: "STAY COMPETITIVE & SCALE",
      desc: "Build a future-ready organization that adapts faster, scales efficiently, and stays ahead of competitors.",
      icon: Trophy,
      color: "text-teal-500",
      bg: "bg-teal-50",
      hoverBg: "hover:bg-teal-500/[0.02]",
      hoverBorder: "hover:border-teal-500/20",
      shadowColor: "hover:shadow-teal-500/5"
    }
  ];

  const benefits = [
    { value: "20-40%", label: "Reduction in operating costs", icon: DollarSign },
    { value: "30-50%", label: "Increase in employee productivity", icon: Users },
    { value: "30-60%", label: "Faster process turnaround time", icon: Clock },
    { value: "25-35%", label: "Improvement in customer satisfaction", icon: Smile },
    { value: "2-5X", label: "ROI on AI initiatives (effective use cases)", icon: TrendingUp }
  ];

  const whatWeDo = [
    {
      title: "Understand Your Business",
      desc: "We study your goals, challenges, processes, systems, and data to understand how your business operates.",
      icon: Search
    },
    {
      title: "Identify High-Impact AI Opportunities",
      desc: "We find the areas where AI can deliver the greatest business value and competitive advantage.",
      icon: Target
    },
    {
      title: "Prioritize & Build Your AI Roadmap",
      desc: "We prioritize the best opportunities and create a practical roadmap aligned with your goals, budget, and timeline.",
      icon: Map
    },
    {
      title: "Guide You to Successful Implementation",
      desc: "We recommend the right solutions, architecture, and step-by-step plan for a successful AI journey.",
      icon: Rocket
    }
  ];

  const whatYouGet = [
    "AI Readiness Assessment",
    "Current State & Process Analysis",
    "High-Impact AI Opportunities",
    "Prioritized Use Cases",
    "AI Strategy & Implementation Roadmap",
    "Solution Recommendations & Architecture",
    "Proof of Concept (PoC) Plan",
    "Timeline & Budget Estimation",
    "Expected Business Benefits & ROI",
    "KPIs & Success Metrics"
  ];

  return (
    <div className="min-h-screen pt-16 bg-slate-50 text-slate-900 font-sans selection:bg-primary selection:text-white">
      
      {/* 1. PAGE HEADER */}
      <section className="bg-gradient-to-b from-slate-50 to-white pt-20 pb-16 relative overflow-hidden border-b border-slate-100">
        {/* Background blobs */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-80 h-80 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headings */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-4"
              >
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight leading-tight uppercase">
                  Is Your Business <br className="hidden md:inline" />Ready for the <span className="text-[#3c59e7] relative inline-block">AI Era<span className="absolute bottom-1 left-0 right-0 h-1.5 bg-[#3c59e7]/20 rounded-full" /></span>?
                </h1>
                <div className="w-16 h-1.5 bg-[#3c59e7] rounded-full" />
              </motion.div>

              <motion.p
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-base md:text-lg font-bold text-[#3c59e7] leading-relaxed max-w-xl"
              >
                Review Your Business Processes. Discover AI Opportunities. Build a Roadmap for Growth.
              </motion.p>
            </div>

            {/* Right Column: Content Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="lg:col-span-5"
            >
              <div className="bg-gradient-to-br from-white to-slate-50/50 border border-slate-200/80 border-l-4 border-l-[#3c59e7] p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 space-y-6">
                
                <div className="space-y-5 text-slate-700 text-sm md:text-base leading-relaxed text-left pl-1 font-medium">
                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mt-1">
                      <Check size={12} className="stroke-[3]" />
                    </span>
                    <p className="font-semibold text-slate-800">
                      Every business has opportunities to reduce costs, improve productivity, automate repetitive work, and increase revenue with AI.
                    </p>
                  </div>

                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-50 text-[#3c59e7] flex items-center justify-center mt-1">
                      <Target size={12} className="stroke-[3]" />
                    </span>
                    <p className="text-slate-600">
                      The challenge is knowing where to start.
                    </p>
                  </div>

                  <div className="flex gap-3 items-start">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#3c59e7]/10 text-[#3c59e7] flex items-center justify-center mt-1">
                      <Rocket size={12} className="stroke-[3]" />
                    </span>
                    <p className="text-slate-600">
                      <span className="font-extrabold text-[#3c59e7]">Our AI Business Assessment</span> helps you identify high-impact opportunities, prioritize investments, and create a practical roadmap to transform your business with confidence.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* 2. 5 REASONS SECTION */}
      <section className="py-20 bg-white border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              5 Reasons Every Business Needs an AI Strategy
            </h2>
            <div className="w-24 h-1 bg-[#3c59e7] mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            {reasons.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <AnimatedSection key={reason.title} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className={`group relative h-full bg-white border border-slate-100 rounded-2xl p-6 flex flex-col justify-between shadow-sm transition-all duration-300 ${reason.hoverBg} ${reason.hoverBorder} ${reason.shadowColor} overflow-hidden`}
                  >
                    {/* Top colored accent stripe */}
                    <div className={`absolute top-0 left-0 right-0 h-1 transition-all duration-300 opacity-0 group-hover:opacity-100 bg-current ${reason.color}`} />
                    
                    <div className="space-y-4 relative z-10">
                      <div className={`w-12 h-12 rounded-xl ${reason.bg} flex items-center justify-center shadow-inner transition-transform duration-305 group-hover:scale-110`}>
                        <Icon className={reason.color} size={24} />
                      </div>
                      <h3 className="text-sm font-extrabold text-slate-800 tracking-wider">
                        {reason.title}
                      </h3>
                      <p className="text-slate-600 text-xs leading-relaxed">
                        {reason.desc}
                      </p>
                    </div>

                    {/* Background watermark number */}
                    <span className="absolute right-4 bottom-2 text-6xl font-black font-mono select-none pointer-events-none opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-300 text-slate-900">
                      {reason.num}
                    </span>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>


      {/* 3. BUSINESS BENEFITS METRICS */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900 tracking-tight uppercase">
              The Business Benefits of AI
            </h2>
            <p className="text-muted-foreground text-sm mt-2">
              (What others are achieving)
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <AnimatedSection key={index} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    className="relative bg-white border border-slate-100 rounded-3xl p-6 text-center space-y-4 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden h-full flex flex-col justify-between"
                  >
                    {/* Corner gradient glow */}
                    <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-[#3c59e7]/10 to-transparent rounded-full blur-xl transition-all duration-300 group-hover:scale-150" />
                    
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-indigo-50 border border-indigo-100/50 flex items-center justify-center mx-auto text-[#3c59e7] transition-transform duration-300 group-hover:rotate-6">
                        <Icon size={20} />
                      </div>
                      
                      <div className="space-y-1">
                        <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
                          {benefit.value}
                        </h3>
                        <div className="w-8 h-1 bg-[#3c59e7]/30 mx-auto rounded-full group-hover:w-12 transition-all duration-300" />
                      </div>
                    </div>
                    
                    <p className="text-xs text-slate-650 font-bold leading-relaxed max-w-[140px] mx-auto mt-2">
                      {benefit.label}
                    </p>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
          <p className="text-center text-[10px] text-slate-400 mt-12">
            *Results vary by industry and use case.
          </p>
        </div>
      </section>

      {/* 4. WHAT WE DO VS WHAT YOU GET */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            
            {/* Left: What We Do */}
            <div className="lg:col-span-6 space-y-8">
              <div className="bg-[#3c59e7] text-white py-3 px-6 rounded-xl font-bold tracking-wider text-sm inline-block w-full text-center md:text-left">
                WHAT WE DO
              </div>

              <div className="space-y-6">
                {whatWeDo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <AnimatedSection key={index} delay={index * 0.1} className="flex gap-4">
                      <div className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-[#3c59e7] flex-shrink-0">
                        <Icon size={22} />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-extrabold text-slate-900 text-sm">
                          {item.title}
                        </h4>
                        <p className="text-slate-600 text-xs leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </AnimatedSection>
                  );
                })}
              </div>
            </div>

            {/* Right: What You Will Get */}
            <div className="lg:col-span-6 space-y-8">
              <div className="bg-[#3c59e7] text-white py-3 px-6 rounded-xl font-bold tracking-wider text-sm inline-block w-full text-center md:text-left">
                WHAT YOU WILL GET
              </div>

              <div className="grid md:grid-cols-12 gap-6 items-start">
                
                {/* List of checkmarks */}
                <div className="md:col-span-7 space-y-3.5">
                  {whatYouGet.map((item, index) => (
                    <div key={index} className="flex items-center gap-2.5 text-slate-700 text-xs font-semibold">
                      <Check className="text-[#3c59e7] w-4.5 h-4.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                {/* Actionable Plan Card with Image */}
                <div className="md:col-span-5 bg-slate-50 border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div className="h-32 w-full overflow-hidden relative">
                    <img 
                      src={workflowImage} 
                      alt="AI Action Plan" 
                      className="w-full h-full object-cover" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent" />
                  </div>
                  <div className="p-4 text-center">
                    <p className="text-xs text-slate-700 font-extrabold leading-relaxed">
                      A clear, actionable plan to maximize value from AI.
                    </p>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. DUAL CTA GRADIENT BANNER */}
      <section className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-800 grid md:grid-cols-2 gap-8 divide-y md:divide-y-0 md:divide-x divide-slate-800/80">
          
          {/* Act Now */}
          <div className="space-y-4 pr-0 md:pr-8">
            <h3 className="text-lg font-bold tracking-wider text-indigo-400 uppercase">
              THE TIME TO ACT IS NOW.
            </h3>
            <p className="text-slate-350 text-xs md:text-sm leading-relaxed">
              AI is no longer a future investment—it's a business advantage today. Let us help you turn AI opportunities into real business results.
            </p>
          </div>

          {/* Start Journey */}
          <div className="space-y-4 pt-6 md:pt-0 pl-0 md:pl-8 flex flex-col justify-between">
            <div className="space-y-2">
              <h3 className="text-lg font-bold tracking-wider text-orange-400 uppercase">
                READY TO START YOUR AI JOURNEY?
              </h3>
              <p className="text-slate-350 text-xs md:text-sm leading-relaxed">
                WorkBooster AI helps you transform your business with a strategy that delivers measurable impact.
              </p>
            </div>
            <div className="pt-4">
              <Button className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white font-bold" asChild>
                <Link to="/automation-opportunities">
                  Book A Call
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* 6. CONTACT DETAIL FOOTER */}
      <section className="py-12 bg-white border-t border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 items-center text-center md:text-left">
            
            {/* Info */}
            <div className="md:col-span-2 grid sm:grid-cols-3 gap-6">
              
              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[#3c59e7]">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase">Email</h4>
                  <p className="text-xs font-semibold text-slate-700">sales@workboosterai.com</p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[#3c59e7]">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase">Phone</h4>
                  <p className="text-xs font-semibold text-slate-700">+91 8122784236</p>
                </div>
              </div>

              <div className="flex items-center gap-3 justify-center md:justify-start">
                <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[#3c59e7]">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-[10px] font-extrabold text-slate-400 uppercase">Location</h4>
                  <p className="text-xs font-semibold text-slate-700">Chennai, India</p>
                </div>
              </div>

            </div>

            {/* Logo/Brand */}
            <div className="flex flex-col items-center md:items-end gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 flex items-center justify-center">
                  <img src={logo} alt="WorkBooster AI" className="w-full h-full object-contain" />
                </div>
                <span className="font-extrabold text-lg text-slate-900 tracking-tight">
                  WorkBooster<span className="text-[#3c59e7]">AI</span>
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                AI Strategy. Real Results.
              </p>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default AIConsulting;
