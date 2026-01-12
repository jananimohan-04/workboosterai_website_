import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Bot,
  Workflow,
  Plug,
  Share2,
  Brain,
  Zap,
  Clock,
  Shield,
  HeadphonesIcon,
  TrendingUp,
  BarChart3,
  Truck,
  Gauge
} from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Counter from "@/components/Counter";
import heroImage from "@/assets/hero-automation.jpg";
import kssLogo from "@/assets/kss-roadways-logo.jpg";
import dhiLogo from "@/assets/dhi-creative-logo.jpg";

const Home = () => {
  const services = [
    {
      icon: Bot,
      title: "AI Chatbots",
      description: "Intelligent conversational agents that handle customer queries 24/7.",
    },
    {
      icon: Workflow,
      title: "Workflow Automation",
      description: "Streamline repetitive tasks and optimize your business processes.",
    },
    {
      icon: Plug,
      title: "API & CRM Integrations",
      description: "Connect your tools and systems for seamless data flow.",
    },
    {
      icon: Share2,
      title: "Social Media Automation",
      description: "Schedule, post, and analyze social content automatically.",
    },
    {
      icon: Brain,
      title: "Custom AI Models",
      description: "Tailored machine learning solutions for your specific needs.",
    },
    {
      icon: Zap,
      title: "Process Optimization",
      description: "Identify bottlenecks and automate for maximum efficiency.",
    },
  ];

  const benefits = [
    {
      icon: Clock,
      title: "Fast Delivery",
      description: "Quick implementation and deployment",
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description: "Grows with your business needs",
    },
    {
      icon: HeadphonesIcon,
      title: "24/7 Support",
      description: "Always here when you need us",
    },
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security standards",
    },
  ];

  const caseStudies = [
    {
      title: "E-commerce Lead Qualification",
      problem: "Manual lead sorting taking 20 hours/week",
      solution: "AI-powered qualification system",
      timeSaved: 85,
      workReduced: 75,
    },
    {
      title: "Customer Support Automation",
      problem: "High ticket volume, slow response times",
      solution: "Intelligent chatbot + ticketing integration",
      timeSaved: 60,
      workReduced: 50,
    },
    {
      title: "Social Media Management",
      problem: "Inconsistent posting, poor engagement tracking",
      solution: "Automated scheduling and analytics system",
    },
  ];

  // Assuming these are navigation items for a separate component,
  // as they don't fit syntactically within this file's existing arrays.
  // If they are meant to be used here, their placement needs to be clarified.
  const navigationItems = [
    { name: "Products", path: "/services" },
    { name: "Solutions", path: "/about" },
    { name: "Customers", path: "/projects" },
    { name: "Our Story", path: "/our-story" },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "CEO, TechCorp",
      quote: "WorkBooster transformed our operations. We've cut manual work by 60% and scaled faster than ever.",
    },
    {
      name: "Michael Chen",
      role: "Operations Director, RetailPro",
      quote: "The automation solutions are intuitive and powerful. ROI was evident within the first month.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-24">
            {/* Left Column: Heading and Subtext */}
            <div className="lg:w-3/5 space-y-8 animate-fade-up">
              <div>
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="text-[52px] md:text-[64px] lg:text-[72px] font-medium leading-[1.1] text-[#1a1a1a] tracking-tight font-outfit"
                >
                  Turning AI Technology into <br />
                  Practical Business Value
                </motion.h1>
                <div className="mt-8">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "35px" }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="h-[1.5px] bg-[#e02b20]"
                  />
                </div>
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="text-[18px] md:text-[20px] lg:text-[22px] text-[#444] leading-relaxed max-w-2xl font-normal font-inter"
              >
                Work Booster AI helps businesses work smarter and grow faster by converting advanced AI technology into <span className="border-b-[1px] border-dotted border-gray-400 pb-[1px] cursor-help">practical, everyday outcomes.</span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="pt-6"
              >
                <Button size="xl" className="bg-[#e02b20] hover:bg-[#c0251b] text-white px-8 py-7 text-[15px] font-bold rounded-[3px] tracking-wide font-inter" asChild>
                  <a href="https://calendly.com/workboosterai/wb-ai-automation-discovery-call" target="_blank" rel="noopener noreferrer">
                    ACCESS OUR APPS <span className="ml-3 text-lg font-light">›</span>
                  </a>
                </Button>
              </motion.div>
            </div>

            {/* Right Column: Featured Apps Card */}
            <div className="lg:w-2/5 w-full">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <Card className="shadow-2xl border-none ring-1 ring-gray-200">
                  <CardContent className="p-8">
                    <h3 className="text-sm font-bold text-gray-500 tracking-widest mb-8 uppercase">Featured Apps</h3>
                    <div className="space-y-8">
                      {[
                        {
                          name: "BoostEntry AI",
                          desc: "Automate data entry & workflows across systems",
                          icon: <Workflow className="text-blue-500" size={24} />,
                          path: "/services#boostentry"
                        },
                        {
                          name: "WorkMate AI",
                          desc: "Your AI co-worker for daily operations",
                          icon: <Bot className="text-purple-500" size={24} />,
                          path: "/services#workmate"
                        },
                        {
                          name: "Ad ROI Intelligence AI",
                          desc: "See the real ROI behind your ad spend",
                          icon: <TrendingUp className="text-orange-500" size={24} />,
                          path: "/services#adroi"
                        },
                        {
                          name: "FleetOps AI",
                          desc: "Intelligent fleet operations & cost control",
                          icon: <Truck className="text-green-500" size={24} />,
                          path: "/services#fleetops"
                        },
                        {
                          name: "TyreMileage AI",
                          desc: "Maximize kilometre-per-tyre using AI",
                          icon: <Gauge className="text-cyan-500" size={24} />,
                          path: "/services#tyremileage"
                        }
                      ].map((app, i) => (
                        <Link
                          key={app.name}
                          to={app.path}
                          className="flex items-start gap-4 group cursor-pointer hover:bg-gray-50 p-2 -m-2 rounded-lg transition-colors"
                        >
                          <div className="mt-1 p-2 bg-gray-100 rounded-md transition-colors group-hover:bg-white shadow-sm ring-1 ring-gray-200">
                            {app.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-bold text-gray-900 group-hover:text-[#3c59e7] transition-colors">{app.name}</h4>
                              <span className="text-gray-400 group-hover:translate-x-1 group-hover:text-[#3c59e7] transition-all">→</span>
                            </div>
                            <p className="text-sm text-gray-500 mt-1 leading-snug">{app.desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </div>
      </section>



      {/* Our AI Products Section */}
      <section className="py-20 md:py-32 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">Featured AI Solutions</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Ready-to-use AI products designed to solve specific business challenges and deliver immediate value.
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {/* BoostEntry AI */}
            <AnimatedSection delay={0.1}>
              <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
                  <CardContent className="p-8 space-y-6">
                    <div className="w-14 h-14 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
                      <Workflow size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">BoostEntry AI</h3>
                      <p className="text-blue-600 font-semibold text-sm mb-4">Automate data entry & workflows across systems</p>
                      <p className="text-gray-600 leading-relaxed">
                        Eliminate manual data entry, approvals, and repetitive workflows across CRM, finance, HR, logistics, and operations.
                      </p>
                    </div>
                    <Button variant="ghost" className="p-0 h-auto text-[#3c59e7] font-bold hover:bg-transparent hover:translate-x-1 transition-all" asChild>
                      <Link to="/services#boostentry">Explore BoostEntry →</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatedSection>

            {/* WorkMate AI */}
            <AnimatedSection delay={0.2}>
              <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
                  <CardContent className="p-8 space-y-6">
                    <div className="w-14 h-14 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600">
                      <Bot size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">WorkMate AI</h3>
                      <p className="text-purple-600 font-semibold text-sm mb-4">Your AI co-worker for daily business operations</p>
                      <p className="text-gray-600 leading-relaxed">
                        Automates routine tasks, analyzes work patterns, and executes actions with approval—boosting employee productivity by 2×.
                      </p>
                    </div>
                    <Button variant="ghost" className="p-0 h-auto text-[#3c59e7] font-bold hover:bg-transparent hover:translate-x-1 transition-all" asChild>
                      <Link to="/services#workmate">Explore WorkMate →</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatedSection>

            {/* Ad ROI Intelligence AI */}
            <AnimatedSection delay={0.3}>
              <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
                  <CardContent className="p-8 space-y-6">
                    <div className="w-14 h-14 bg-orange-100 rounded-xl flex items-center justify-center text-orange-600">
                      <BarChart3 size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">Ad ROI Intelligence AI</h3>
                      <p className="text-orange-600 font-semibold text-sm mb-4">See the real ROI behind your ad spend</p>
                      <p className="text-gray-600 leading-relaxed">
                        Connect ad platforms and revenue data to instantly understand profit, loss, and true campaign performance.
                      </p>
                    </div>
                    <Button variant="ghost" className="p-0 h-auto text-[#3c59e7] font-bold hover:bg-transparent hover:translate-x-1 transition-all" asChild>
                      <Link to="/services#adroi">Explore Ad ROI →</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatedSection>

            {/* FleetOps AI */}
            <AnimatedSection delay={0.4}>
              <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
                  <CardContent className="p-8 space-y-6">
                    <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                      <Truck size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">FleetOps AI</h3>
                      <p className="text-green-600 font-semibold text-sm mb-4">Intelligent fleet operations & cost control</p>
                      <p className="text-gray-600 leading-relaxed">
                        A centralized AI platform to manage fleet performance, fuel efficiency, maintenance, and operational insights.
                      </p>
                    </div>
                    <Button variant="ghost" className="p-0 h-auto text-[#3c59e7] font-bold hover:bg-transparent hover:translate-x-1 transition-all" asChild>
                      <Link to="/services#fleetops">Explore FleetOps →</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatedSection>

            {/* TyreMileage AI */}
            <AnimatedSection delay={0.5}>
              <motion.div whileHover={{ y: -8 }} transition={{ duration: 0.3 }}>
                <Card className="h-full border-none shadow-lg hover:shadow-2xl transition-all duration-300 bg-white">
                  <CardContent className="p-8 space-y-6">
                    <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center text-cyan-600">
                      <Gauge size={32} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">TyreMileage AI</h3>
                      <p className="text-cyan-600 font-semibold text-sm mb-4">Maximize kilometre-per-tyre using AI</p>
                      <p className="text-gray-600 leading-relaxed">
                        AI-driven tyre intelligence that improves tyre life using route data, driver behavior, and usage patterns.
                      </p>
                    </div>
                    <Button variant="ghost" className="p-0 h-auto text-[#3c59e7] font-bold hover:bg-transparent hover:translate-x-1 transition-all" asChild>
                      <Link to="/services#tyremileage">Explore TyreMileage →</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-12 md:py-16 border-y border-border bg-section-light">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in">
            <p className="text-center text-2xl md:text-3xl font-semibold text-muted-foreground mb-8">
              Trusted by innovative companies worldwide
            </p>
            <div className="flex flex-wrap items-center justify-center gap-12 md:gap-16 max-w-4xl mx-auto">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="hover:scale-110 transition-all duration-300"
              >
                <img
                  src={kssLogo}
                  alt="KSS Roadways"
                  className="h-16 md:h-20 w-auto object-contain"
                />
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="hover:scale-110 transition-all duration-300"
              >
                <img
                  src={dhiLogo}
                  alt="DHI Creative Services"
                  className="h-16 md:h-20 w-auto object-contain"
                />
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Why WorkBooster AI */}
      <section className="py-16 md:py-24 bg-section-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why WorkBooster AI</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Proven AI products that transform complex business data into actionable growth and efficiency
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              "Specialized B2B Workflow Automation",
              "AI-Driven Resource Optimization",
              "Full Ad Spend ROI Transparency",
              "Enhanced Employee Productivity",
              "Real-Time Operational Insights",
              "Measurable Business Value from Day One",
              "Continuous Expert Monitoring"
            ].map((feature, index) => (
              <AnimatedSection key={feature} delay={index * 0.08} animation="slide-right">
                <motion.div
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
                    <CardContent className="p-6 flex items-center gap-4">
                      <motion.div
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center text-white shadow-lg"
                      >
                        ✓
                      </motion.div>
                      <p className="font-medium text-foreground">{feature}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real results from real businesses
            </p>
          </AnimatedSection>

          {/* Featured Case Study: KSS Roadways */}
          <AnimatedSection delay={0.1} className="mb-12">
            <Card className="border-2 border-primary/20 hover:shadow-2xl transition-all duration-500 bg-gradient-to-br from-purple-50/50 to-blue-50/50 dark:from-purple-950/20 dark:to-blue-950/20">
              <CardContent className="p-8 md:p-12">
                <div className="text-center mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
                    Success Story: KSS Roadways
                  </h3>
                  <h4 className="text-xl font-semibold text-primary mb-4">What We Implemented</h4>
                </div>

                <div className="space-y-4 mb-8 max-w-4xl mx-auto">
                  <p className="text-muted-foreground leading-relaxed">
                    KSS Roadways managed close to 1,000 invoices manually every day, with a 20-member team dedicated to entering data into their ERP system.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    After implementing <span className="font-semibold text-primary">BoostEntryAI</span>, over <span className="font-semibold text-primary">80% of their manual data entry work was automated</span>. This improved accuracy, saved time, and allowed the team to focus on higher-value operational tasks instead of repetitive entry work.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                    <div className="p-6 rounded-lg bg-gradient-to-br from-blue-500/10 to-blue-600/10 border border-blue-500/20">
                      <p className="text-sm text-muted-foreground mb-2">Automated</p>
                      <p className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent mb-1">80%</p>
                      <p className="text-xs text-muted-foreground">Reduced team size</p>
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                    <div className="p-6 rounded-lg bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/20">
                      <p className="text-sm text-muted-foreground mb-2">Man-Hours Saved</p>
                      <p className="text-4xl font-bold bg-gradient-to-r from-cyan-600 to-cyan-400 bg-clip-text text-transparent mb-1">2,770+</p>
                      <p className="text-xs text-muted-foreground">hours saved per month</p>
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                    <div className="p-6 rounded-lg bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20">
                      <p className="text-sm text-muted-foreground mb-2">Team Size Reduced</p>
                      <p className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-purple-400 bg-clip-text text-transparent mb-1">20 → 4</p>
                      <p className="text-xs text-muted-foreground">Less Manual Effort</p>
                    </div>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
                    <div className="p-6 rounded-lg bg-gradient-to-br from-pink-500/10 to-pink-600/10 border border-pink-500/20">
                      <p className="text-sm text-muted-foreground mb-2">Error Reduction</p>
                      <p className="text-4xl font-bold bg-gradient-to-r from-pink-600 to-pink-400 bg-clip-text text-transparent mb-1">90%</p>
                      <p className="text-xs text-muted-foreground">Improved accuracy</p>
                    </div>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </AnimatedSection>

        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 md:py-24 bg-section-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection key={testimonial.name} delay={index * 0.2}>
                <Card className="h-full">
                  <CardContent className="p-6 space-y-4">
                    <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 md:py-24 gradient-cta">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Ready to Automate Your Business?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Let's discuss how we can help you save time, reduce costs, and scale efficiently.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">Talk to Our Team</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
