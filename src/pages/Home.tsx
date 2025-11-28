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
  TrendingUp
} from "lucide-react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Counter from "@/components/Counter";
import heroImage from "@/assets/hero-automation.jpg";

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
      timeSaved: 70,
      workReduced: 65,
    },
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
      <section className="gradient-hero pt-24 pb-16 md:pt-32 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
              >
                Automate and Scale Your Business with AI
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.15 }}
                className="text-lg md:text-xl text-muted-foreground"
              >
                We design intelligent bots, workflows, and integrations that reduce manual work and boost productivity.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Button size="lg" asChild>
                  <Link to="/contact">Book a Demo</Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link to="/contact">Request a Quote</Link>
                </Button>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.3 }}
              className="relative"
            >
              <motion.img
                src={heroImage}
                alt="AI Automation"
                className="rounded-2xl shadow-2xl w-full"
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.02, 1]
                }}
                transition={{ 
                  duration: 5, 
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-8 border-y border-border bg-section-light">
        <div className="container mx-auto px-4">
          <AnimatedSection animation="fade-in">
            <p className="text-center text-sm text-muted-foreground mb-6">
              Trusted by innovative companies worldwide
            </p>
            <div className="flex flex-wrap justify-center items-center gap-8 opacity-40">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="h-8 w-24 bg-muted rounded"></div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What We Do</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive AI-powered automation solutions tailored to your business needs
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 0.1}>
                <Card className="h-full transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 border-2 hover:border-primary group">
                  <CardContent className="p-6 space-y-4">
                    <motion.div
                      initial={{ scale: 0.9 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                      className="w-12 h-12 bg-gradient-to-br from-gradient-blue/10 via-gradient-pink/10 to-gradient-slate/10 rounded-lg flex items-center justify-center group-hover:gradient-logo group-hover:scale-110 group-hover:shadow-glow transition-all duration-500"
                    >
                      <service.icon className="text-transparent bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text group-hover:text-primary-foreground transition-all duration-300" size={24} />
                    </motion.div>
                    <h3 className="text-xl font-semibold">{service.title}</h3>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 md:py-24 bg-section-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We deliver results with speed, reliability, and ongoing support
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, index) => (
              <AnimatedSection key={benefit.title} delay={index * 0.12} animation="slide-right">
                <motion.div 
                  whileHover={{ scale: 1.05 }}
                  className="text-center space-y-3 p-6 hover:shadow-glow transition-all duration-300 rounded-lg"
                >
                  <motion.div 
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-16 h-16 bg-gradient-to-br from-gradient-blue/20 via-gradient-pink/20 to-gradient-slate/20 rounded-full flex items-center justify-center mx-auto hover:shadow-glow"
                  >
                    <benefit.icon className="text-transparent bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text" size={32} />
                  </motion.div>
                  <h3 className="text-lg font-semibold">{benefit.title}</h3>
                  <p className="text-muted-foreground text-sm">{benefit.description}</p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Preview */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Success Stories</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real results from real businesses
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {caseStudies.map((study, index) => (
              <AnimatedSection key={study.title} delay={index * 0.15}>
                <motion.div whileHover={{ y: -8 }}>
                  <Card className="h-full hover:shadow-glow transition-all duration-500 border-2 hover:border-transparent hover:bg-gradient-to-br hover:from-gradient-blue/5 hover:to-gradient-pink/5 group">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-xl font-semibold group-hover:gradient-icon transition-all duration-300">{study.title}</h3>
                      <div className="space-y-2">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium text-destructive">Problem:</span> {study.problem}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text text-transparent">Solution:</span> {study.solution}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gradient-blue/20">
                        <div>
                          <p className="text-2xl font-bold bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text text-transparent">
                            <Counter end={study.timeSaved} suffix="%" />
                          </p>
                          <p className="text-xs text-muted-foreground">Time Saved</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold bg-gradient-to-r from-gradient-pink to-gradient-slate bg-clip-text text-transparent">
                            <Counter end={study.workReduced} suffix="%" />
                          </p>
                          <p className="text-xs text-muted-foreground">Work Reduced</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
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
