import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  Workflow,
  Bot,
  Package,
  CheckCircle2,
  ArrowRight,
  Shield,
  Users,
  Building2,
  Truck,
  Calculator,
  Briefcase,
  Factory,
  Lock,
  Eye,
  ClipboardCheck,
  KeyboardIcon,
  Mail,
  Repeat,
  Clock,
  AlertTriangle,
  EyeOff,
  ArrowDown
} from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";

const Home = () => {
  const painPoints = [
    { text: "Manual data entry", icon: KeyboardIcon, desc: "Hours lost typing the same data" },
    { text: "Emails, Excel, and follow-ups", icon: Mail, desc: "Constant back-and-forth communication" },
    { text: "Repetitive tasks done by people", icon: Repeat, desc: "Skilled employees doing mundane work" },
    { text: "Delays caused by coordination", icon: Clock, desc: "Waiting for approvals and responses" },
    { text: "Errors from copy-paste work", icon: AlertTriangle, desc: "Mistakes that cost time and money" },
    { text: "No clear visibility of operations", icon: EyeOff, desc: "Can't see what's happening in real-time" }
  ];

  const products = [
    {
      name: "CustomsFlow",
      tagline: "AI Workflow for Customs Operations",
      description: "End-to-end workflow for customs brokers and import/export teams. From document upload to clearance tracking — all in one intelligent system.",
      ideal: "CHA firms, logistics companies, EXIM teams",
      icon: Workflow,
      color: "purple",
      url: "https://customsflow.workboosterai.com/welcome"
    },
    {
      name: "TrackContainer",
      tagline: "Smart Container Tracking",
      description: "Real-time container and shipment tracking with automatic updates and alerts. No more calling, checking multiple portals, or guessing.",
      ideal: "Logistics, supply chain, import/export teams",
      icon: Package,
      color: "orange",
      url: "https://trackcontainer.in/"
    },
    {
      name: "BoostEntry",
      tagline: "AI Data Entry Automation",
      description: "Automatically read documents and enter data into your systems. Invoices, PDFs, forms — converted into accurate entries in seconds.",
      ideal: "Operations, finance, admin, logistics",
      icon: FileText,
      color: "blue",
      url: "https://boostentryai.com/"
    },
    {
      name: "WorkMate",
      tagline: "AI for Everyday Work Automation",
      description: "Automate approvals, follow-ups, internal workflows, and repetitive tasks. Your silent digital assistant across departments.",
      ideal: "Admin, HR, operations, back office teams",
      icon: Bot,
      color: "green",
      url: "https://workmate.workboosterai.com"
    }
  ];

  const howItWorks = [
    { step: 1, title: "Connect", desc: "Connect your documents, systems, or workflows" },
    { step: 2, title: "Train", desc: "Train AI on your process (we help you)" },
    { step: 3, title: "Automate", desc: "Automate work and see results immediately" }
  ];

  const whyReasons = [
    "Reduce manual work by up to 70%",
    "Improve accuracy and consistency",
    "Faster turnaround time",
    "Better visibility & control",

    "Secure, scalable, and reliable",
    "Human-first AI design"
  ];

  const whoItsFor = [
    { name: "Logistics & Customs Brokers", icon: Truck },
    { name: "Manufacturing & Operations", icon: Factory },
    { name: "Finance & Accounting Teams", icon: Calculator },
    { name: "Admin & Back Office Teams", icon: Briefcase },
    { name: "Growing SMEs & Enterprises", icon: Building2 }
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
      {/* HERO SECTION */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-[42px] md:text-[56px] lg:text-[64px] font-bold leading-[1.1] text-[#1a1a1a] tracking-tight"
            >
              Business Work, Rebuilt with{" "}
              <span className="bg-gradient-to-r from-[#3c59e7] to-[#6b7cef] bg-clip-text text-transparent">Human + AI</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-[18px] md:text-[20px] text-gray-600 leading-relaxed max-w-2xl mx-auto"
            >
              Thoughtfully designed AI products that support your people, simplify operations, and make everyday business work better.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center pt-4"
            >
              <Button size="lg" className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white px-8 py-6 text-[15px] font-semibold rounded-lg" asChild>
                <Link to="/#products">Explore Products</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-2 border-gray-200 text-gray-700 hover:border-[#3c59e7] hover:text-[#3c59e7] hover:bg-transparrent px-8 py-6 text-[15px] font-semibold rounded-lg" asChild>
                <a href="https://calendly.com/workboosterai/wb-ai-automation-discovery-call" target="_blank" rel="noopener noreferrer">Request a Demo</a>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SCROLLING PRODUCT STRIP */}
      <section className="py-10 bg-gray-50 border-y border-gray-100">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-2 h-2 bg-[#3c59e7] rounded-full animate-pulse" />
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Our Products</p>
          </div>

          {/* Desktop: Grid Layout / Mobile: Horizontal Scroll */}
          <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
            {products.map((product, i) => {
              const colors = getColorClasses(product.color);
              const Icon = product.icon;
              return (
                <motion.div
                  key={product.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                >
                  {product.url.startsWith("http") ? (
                    <a href={product.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                      <div className={`flex items-center gap-4 px-5 py-4 bg-white rounded-xl shadow-sm border-2 ${colors.border} hover:shadow-lg transition-all duration-300 h-full`}>
                        <div className={`w-11 h-11 ${colors.bg} rounded-lg flex items-center justify-center ${colors.text} flex-shrink-0`}>
                          <Icon size={22} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900 text-sm whitespace-nowrap">{product.name}</h3>
                          <p className={`text-xs ${colors.text} leading-snug`}>{product.tagline}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                      </div>
                    </a>
                  ) : (
                    <Link to={product.url} className="block h-full">
                      <div className={`flex items-center gap-4 px-5 py-4 bg-white rounded-xl shadow-sm border-2 ${colors.border} hover:shadow-lg transition-all duration-300 h-full`}>
                        <div className={`w-11 h-11 ${colors.bg} rounded-lg flex items-center justify-center ${colors.text} flex-shrink-0`}>
                          <Icon size={22} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-900 text-sm whitespace-nowrap">{product.name}</h3>
                          <p className={`text-xs ${colors.text} leading-snug`}>{product.tagline}</p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-300 flex-shrink-0" />
                      </div>
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Mobile: Horizontal Scroll */}
          <div className="md:hidden overflow-x-auto pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            <div className="flex gap-3 px-1">
              {products.map((product, i) => {
                const colors = getColorClasses(product.color);
                const Icon = product.icon;
                return (
                  <motion.div
                    key={product.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex-shrink-0"
                  >
                    {product.url.startsWith("http") ? (
                      <a href={product.url} target="_blank" rel="noopener noreferrer" className="block">
                        <div className={`flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm border-2 ${colors.border} min-w-[240px]`}>
                          <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center ${colors.text} flex-shrink-0`}>
                            <Icon size={20} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-900 text-sm">{product.name}</h3>
                            <p className={`text-xs ${colors.text}`}>{product.tagline}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gray-300" />
                        </div>
                      </a>
                    ) : (
                      <Link to={product.url} className="block">
                        <div className={`flex items-center gap-3 px-4 py-3 bg-white rounded-xl shadow-sm border-2 ${colors.border} min-w-[240px]`}>
                          <div className={`w-10 h-10 ${colors.bg} rounded-lg flex items-center justify-center ${colors.text} flex-shrink-0`}>
                            <Icon size={20} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-gray-900 text-sm">{product.name}</h3>
                            <p className={`text-xs ${colors.text}`}>{product.tagline}</p>
                          </div>
                          <ArrowRight className="w-4 h-4 text-gray-300" />
                        </div>
                      </Link>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* PAIN SECTION */}
      <section className="py-20 md:py-28 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="inline-block px-4 py-2 bg-red-100 text-red-600 rounded-full text-sm font-semibold mb-6"
              >
                ⚠️ The Problem
              </motion.div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                Business Work Is Still{" "}
                <span className="text-red-500">Too Manual</span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">Most businesses still depend on outdated, time-consuming processes:</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
              {painPoints.map((point, i) => {
                const Icon = point.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.02, y: -4 }}
                    className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-red-100 to-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-red-500" />
                      </div>
                      <div>
                        <h3 className="font-bold text-gray-900 mb-1">{point.text}</h3>
                        <p className="text-sm text-gray-500">{point.desc}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 px-6 py-4 bg-gradient-to-r from-red-50 to-orange-50 rounded-2xl border border-red-100">
                <ArrowDown className="w-5 h-5 text-red-500 animate-bounce" />
                <p className="text-lg md:text-xl text-gray-700 font-semibold">
                  This slows teams down, increases costs, and <span className="text-red-500">limits growth.</span>
                </p>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>



      {/* PRODUCT SUITE */}
      <section id="products" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              AI Products Tailored to Your Industry and Line of Business
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {products.map((product, i) => {
              const colors = getColorClasses(product.color);
              const Icon = product.icon;
              return (
                <AnimatedSection key={product.name} delay={i * 0.1}>
                  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                    <Card className={`h-full border-2 ${colors.border} hover:shadow-xl transition-all duration-300`}>
                      <CardContent className="p-8">
                        <div className="flex items-start gap-4 mb-4">
                          <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center ${colors.text}`}>
                            <Icon size={28} />
                          </div>
                          <div>
                            <h3 className="text-2xl font-bold text-gray-900">{product.name}</h3>
                            <p className={`${colors.text} font-semibold text-sm`}>{product.tagline}</p>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-4 leading-relaxed">{product.description}</p>
                        <p className="text-sm text-gray-500 mb-6">
                          <span className="font-semibold">Ideal for:</span> {product.ideal}
                        </p>
                        <Button variant="ghost" className={`p-0 h-auto ${colors.text} font-bold hover:bg-transparent group`} asChild>
                          {product.url.startsWith("http") ? (
                            <a href={product.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                              View Product <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </a>
                          ) : (
                            <Link to={product.url} className="flex items-center gap-2">
                              View Product <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          )}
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

      {/* HOW IT WORKS */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Simple to Start. Powerful in Use.
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {howItWorks.map((item, i) => (
              <AnimatedSection key={i} delay={i * 0.15}>
                <div className="text-center">
                  <div className="w-16 h-16 bg-[#3c59e7] text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* WHY WORK BOOSTER AI */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Designed for Business Owners Who Want Results
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {whyReasons.map((reason, i) => (
              <AnimatedSection key={i} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  className="flex items-center gap-3 p-4 bg-green-50 rounded-lg border border-green-100"
                >
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700 font-medium">{reason}</span>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR */}
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Who It's For
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-5xl mx-auto mb-12">
            {whoItsFor.map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={i} delay={i * 0.1}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="text-center p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all"
                  >
                    <div className="w-12 h-12 bg-[#3c59e7]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-6 h-6 text-[#3c59e7]" />
                    </div>
                    <p className="text-sm font-medium text-gray-700">{item.name}</p>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection>
            <p className="text-center text-lg text-gray-600 font-medium">
              If your team does repetitive work — we can automate it.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* SECURITY & TRUST */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Built With Privacy and Control at Its Core
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {[
                { icon: Lock, text: "Your data stays yours" },
                { icon: Shield, text: "Enterprise-grade security" },
                { icon: Users, text: "Role-based access" },
                { icon: ClipboardCheck, text: "Audit logs and controls" },
                { icon: Eye, text: "Hosted securely with compliance-ready infrastructure" }
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <div className="w-10 h-10 bg-[#3c59e7]/10 rounded-lg flex items-center justify-center">
                      <Icon className="w-5 h-5 text-[#3c59e7]" />
                    </div>
                    <span className="text-gray-700 font-medium">{item.text}</span>
                  </motion.div>
                );
              })}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-[#3c59e7] to-[#5a75f0]">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Rebuild Your Business Work with AI?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              See how Work Booster AI can remove manual work, reduce stress, and help your team do more — without adding more people.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white bg-none text-[#3c59e7] hover:bg-white/90 px-8 py-6 text-[15px] font-semibold rounded-lg shadow-lg border-2 border-transparent hover:border-white/50 transition-all duration-300" asChild>
                <a href="https://calendly.com/workboosterai/wb-ai-automation-discovery-call" target="_blank" rel="noopener noreferrer">Request a Demo</a>
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#3c59e7] px-8 py-6 text-[15px] font-semibold rounded-lg shadow-lg transition-all duration-300" asChild>
                <Link to="/#products">Explore Products</Link>
              </Button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Home;
