import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Brain,
  Code,
  Workflow,
  Users,
  Cpu,
  Shield,
  Zap,
  Lock,
  Briefcase,
  Settings,
  FileText,
  Package,
  Truck,
  Factory,
  Heart,
  Landmark,
  ShoppingBag,
  Scale,
  Building2,
  ArrowRight,
  CheckCircle2,
  HelpCircle
} from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const Home = () => {
  const solutions = [
    {
      title: "AI Business Assessment",
      description: "Plan your AI journey with expert consulting, AI readiness assessments, solution architecture, and proof of concepts.",
      buttonText: "Learn More",
      path: "/solutions/ai-consulting",
      icon: Brain,
      color: "blue",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      title: "Custom AI Solutions",
      description: "Build intelligent applications, automate business processes, integrate AI into existing systems, and streamline operations.",
      buttonText: "Learn More",
      path: "/solutions/custom-ai-solutions",
      icon: Code,
      color: "purple",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      title: "Our AI Platforms",
      description: "Ready-to-deploy AI platforms that reduce implementation time and accelerate business transformation.",
      buttonText: "Explore Platforms",
      path: "/platforms",
      icon: Workflow,
      color: "orange",
      gradient: "from-orange-500 to-red-500"
    },
    {
      title: "Dedicated AI Engineering Teams",
      description: "Scale your projects with experienced AI engineers working as an extension of your team.",
      buttonText: "Hire AI Engineers",
      path: "/solutions/dedicated-ai-engineering",
      icon: Users,
      color: "green",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  const whyChooseUs = [
    { text: "AI-First Company", icon: Cpu },
    { text: "Experienced AI Engineers", icon: Users },
    { text: "Custom AI Development", icon: Code },
    { text: "Enterprise-Ready Solutions", icon: Shield },
    { text: "Faster Project Delivery", icon: Zap },
    { text: "Secure Cloud Architecture", icon: Lock },
    { text: "Long-Term Technology Partner", icon: Briefcase },
    { text: "Ongoing Support & Maintenance", icon: Settings }
  ];

  const featuredPlatforms = [
    {
      name: "CustomsFlow AI",
      tagline: "Customs Operations Automation",
      description: "AI-powered customs documentation and workflow automation.",
      icon: Workflow,
      color: "purple",
      url: "https://beta.customsflowai.in"
    },
    {
      name: "BoostEntry AI",
      tagline: "Intelligent OCR Automation",
      description: "Intelligent OCR and automated data entry.",
      icon: FileText,
      color: "blue",
      url: "https://boostentryai.com/"
    },
    {
      name: "TrackContainer",
      tagline: "Smart Logistics Visibility",
      description: "Smart logistics visibility and container tracking.",
      icon: Package,
      color: "orange",
      url: "https://trackcontainer.in/"
    }
  ];

  const industries = [
    { name: "Logistics", icon: Truck },
    { name: "Manufacturing", icon: Factory },
    { name: "Healthcare", icon: Heart },
    { name: "Banking", icon: Landmark },
    { name: "Insurance", icon: Shield },
    { name: "Retail", icon: ShoppingBag },
    { name: "Legal", icon: Scale },
    { name: "Government", icon: Building2 }
  ];

  const processSteps = [
    { step: 1, name: "Discover", desc: "Identify process gaps and automation opportunities." },
    { step: 2, name: "Consult", desc: "Formulate custom strategy, architecture and roadmap." },
    { step: 3, name: "Design", desc: "Prototype workflows and model integration schemas." },
    { step: 4, name: "Develop", desc: "Train models, build apps and set up RAG pipelines." },
    { step: 5, name: "Deploy", desc: "Integration testing and secure production release." },
    { step: 6, name: "Support", desc: "Continuous monitoring, fine-tuning and updates." }
  ];

  const technologies = [
    "OpenAI", "Anthropic Claude", "Google Gemini", "Python",
    "FastAPI", "LangChain", "LangGraph", "MCP",
    "Azure AI", "AWS", "Docker", "Kubernetes",
    "PostgreSQL", "Vector Databases"
  ];

  const getColorClasses = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string }> = {
      blue: { bg: "bg-blue-100", text: "text-blue-600", border: "border-blue-200" },
      purple: { bg: "bg-purple-100", text: "text-purple-600", border: "border-purple-200" },
      green: { bg: "bg-green-100", text: "text-green-600", border: "border-green-200" },
      orange: { bg: "bg-orange-100", text: "text-orange-600", border: "border-orange-200" }
    };
    return colors[color] || colors.blue;
  };

  return (
    <div className="min-h-screen">
      {/* 2. HERO SECTION */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-5xl mx-auto text-center space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-[42px] md:text-[56px] lg:text-[64px] font-bold leading-[1.1] text-[#1a1a1a] tracking-tight md:whitespace-nowrap"
            >
              Build Smarter Businesses with{" "}
              <span className="bg-gradient-to-r from-[#3c59e7] to-[#6b7cef] bg-clip-text text-transparent">AI</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-[20px] md:text-[24px] font-semibold text-gray-700 tracking-tight"
            >
              Improve Turnaround Time. Increase Productivity. Reduce Operational Costs.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="text-[16px] md:text-[18px] text-gray-500 leading-relaxed max-w-3xl mx-auto"
            >
              AI Platforms, AI Consulting, Intelligent Automation, Custom AI Solutions, and AI Engineering—all built to work seamlessly with your existing business systems.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            >
              <Button size="lg" className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white px-8 py-6 text-[15px] font-semibold rounded-lg shadow-md" asChild>
                <Link to="/automation-opportunities">
                  Schedule a Free Consultation
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-gray-200 text-gray-700 hover:border-[#3c59e7] hover:text-[#3c59e7] px-8 py-6 text-[15px] font-semibold rounded-lg" asChild>
                <Link to="/solutions/ai-consulting">Explore Our Solutions</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. WHO WE ARE */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4 max-w-5xl">
          <AnimatedSection className="grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full">
                Who We Are
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                Your Trusted AI Technology Partner
              </h2>
            </div>
            <div className="md:col-span-7">
              <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                We help organizations adopt Artificial Intelligence with confidence. From strategy and consulting to implementation and long-term support, WorkBooster AI delivers end-to-end AI solutions that improve productivity, automate operations, and drive business growth.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* 4. OUR SOLUTIONS */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Solutions
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Empowering your organization with state-of-the-art intelligent systems.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {solutions.map((sol, i) => {
              const Icon = sol.icon;
              const colors = getColorClasses(sol.color);
              return (
                <AnimatedSection key={sol.title} delay={i * 0.1}>
                  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="h-full">
                    <Card className={`h-full border-2 ${colors.border} hover:shadow-xl transition-all duration-300`}>
                      <CardContent className="p-8 flex flex-col justify-between h-full space-y-6">
                        <div className="space-y-4">
                          <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center ${colors.text}`}>
                            <Icon size={28} />
                          </div>
                          <h3 className="text-2xl font-bold text-gray-900">{sol.title}</h3>
                          <p className="text-gray-600 leading-relaxed text-sm">{sol.description}</p>
                        </div>
                        <Button className="w-full bg-[#3c59e7] hover:bg-[#2d48d6] text-white flex items-center justify-center gap-2" asChild>
                          <Link to={sol.path}>
                            {sol.buttonText} <ArrowRight size={16} />
                          </Link>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE WORKBOOSTER AI */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose WorkBooster AI
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We engineered a design system based on reliability, scale, and enterprise grade execution.
            </p>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {whyChooseUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={item.text} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    className="flex items-center gap-3 p-4 bg-white rounded-xl border border-gray-100 shadow-sm"
                  >
                    <div className="w-10 h-10 bg-[#3c59e7]/10 rounded-lg flex items-center justify-center text-[#3c59e7] flex-shrink-0">
                      <Icon size={20} />
                    </div>
                    <span className="text-gray-700 font-semibold text-sm">{item.text}</span>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. FEATURED AI PLATFORMS */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured AI Platforms
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Ready-to-deploy products built with production integrations.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {featuredPlatforms.map((platform, i) => {
              const colors = getColorClasses(platform.color);
              const Icon = platform.icon;
              return (
                <AnimatedSection key={platform.name} delay={i * 0.1}>
                  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }} className="h-full">
                    <Card className={`h-full border-2 ${colors.border} hover:shadow-xl transition-all duration-300`}>
                      <CardContent className="p-6 flex flex-col justify-between h-full space-y-6">
                        <div className="space-y-4">
                          <div className={`w-12 h-12 ${colors.bg} rounded-lg flex items-center justify-center ${colors.text}`}>
                            <Icon size={24} />
                          </div>
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{platform.name}</h3>
                            <span className={`text-xs ${colors.text} font-bold`}>{platform.tagline}</span>
                          </div>
                          <p className="text-gray-600 text-sm leading-relaxed">{platform.description}</p>
                        </div>
                        <Button variant="outline" className="w-full border-2 hover:bg-[#3c59e7] hover:text-white transition-colors" asChild>
                          <a href={platform.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2">
                            Open Platform <ArrowRight size={14} />
                          </a>
                        </Button>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection className="text-center">
            <Button size="lg" className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white px-8" asChild>
              <Link to="/platforms">View All Platforms</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* 7. INDUSTRIES WE SERVE */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Delivering specialized workflows across various business sectors.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
            {industries.map((ind, i) => {
              const Icon = ind.icon;
              return (
                <AnimatedSection key={ind.name} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all border border-gray-100"
                  >
                    <div className="w-12 h-12 bg-[#3c59e7]/10 rounded-full flex items-center justify-center mx-auto mb-4 text-[#3c59e7]">
                      <Icon size={24} />
                    </div>
                    <p className="text-sm font-semibold text-gray-700">{ind.name}</p>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection className="text-center">
            <Button variant="outline" className="border-2 border-gray-200 text-gray-700 hover:border-[#3c59e7] hover:text-[#3c59e7]" asChild>
              <Link to="/industries">Explore Industry Use Cases</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>

      {/* 8. OUR PROCESS */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A comprehensive horizontal timeline mapping client delivery from scoping to support.
            </p>
          </AnimatedSection>

          {/* Timeline Cards grid for mobile / Horizontal flow on desktop */}
          <div className="grid md:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {processSteps.map((step, i) => (
              <AnimatedSection key={step.name} delay={i * 0.1}>
                <div className="relative p-6 bg-gray-50 rounded-xl border border-gray-100 text-center h-full flex flex-col justify-between">
                  <div>
                    <span className="text-3xl font-extrabold text-[#3c59e7]/20 block mb-2">0{step.step}</span>
                    <h3 className="font-bold text-gray-900 mb-2">{step.name}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{step.desc}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 9. TECHNOLOGY EXPERTISE */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Technology Expertise
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              We integrate and construct with the most robust platforms and frameworks available.
            </p>
          </AnimatedSection>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {technologies.map((tech, i) => (
              <AnimatedSection key={tech} delay={i * 0.04}>
                <motion.div
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="px-5 py-2.5 bg-white border border-gray-100 rounded-full text-xs font-semibold text-gray-700 shadow-sm hover:border-[#3c59e7] hover:text-[#3c59e7] transition-all cursor-default"
                >
                  {tech}
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-r from-[#3c59e7] to-[#5a75f0]">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl font-bold text-white">
              Ready to Build with AI?
            </h2>
            <p className="text-lg text-white/90 leading-relaxed">
              Let's discuss your AI strategy and discover how WorkBooster AI can help transform your business.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[#3c59e7] hover:bg-white/90 px-8 py-6 text-[15px] font-semibold rounded-lg shadow-lg border-2 border-transparent hover:border-white/50 transition-all duration-300" asChild>
                <Link to="/automation-opportunities">
                  Schedule Free Consultation
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#3c59e7] px-8 py-6 text-[15px] font-semibold rounded-lg shadow-lg transition-all duration-300" asChild>
                <Link to="/contact">Contact Our Experts</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
