import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import Counter from "@/components/Counter";
import { TrendingUp, Clock, DollarSign } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Automated Lead Qualification System",
      problem: "Sales team spending 15+ hours per week manually sorting and qualifying incoming leads from multiple sources.",
      solution: "Built an AI-powered lead scoring system that integrates with CRM, automatically qualifies leads based on custom criteria, and routes them to the right sales representative.",
      timeSaved: 85,
      workReduced: 75,
      costReduction: 40,
    },
    {
      title: "Customer Support AI Chatbot",
      problem: "High volume of repetitive customer inquiries causing long response times and support team burnout.",
      solution: "Deployed intelligent chatbot with natural language processing, integrated with knowledge base and ticketing system for seamless escalation.",
      timeSaved: 60,
      workReduced: 50,
      costReduction: 35,
    },
    {
      title: "Invoice Processing Automation",
      problem: "Manual data entry of invoices taking 20+ hours weekly with frequent errors and delayed processing.",
      solution: "Implemented OCR and AI-based invoice extraction system with automated validation and ERP integration.",
      timeSaved: 90,
      workReduced: 80,
      costReduction: 55,
    },
    {
      title: "Social Media Content Automation",
      problem: "Inconsistent posting schedule, poor engagement tracking, and manual content distribution across platforms.",
      solution: "Created unified content management system with AI-powered scheduling, multi-platform posting, and analytics dashboard.",
      timeSaved: 70,
      workReduced: 65,
      costReduction: 45,
    },
    {
      title: "HR Onboarding Workflow",
      problem: "Complex onboarding process requiring coordination across multiple departments with frequent delays.",
      solution: "Automated end-to-end onboarding workflow with task assignments, document collection, and integration with HR systems.",
      timeSaved: 75,
      workReduced: 70,
      costReduction: 50,
    },
    {
      title: "Inventory Management System",
      problem: "Manual inventory tracking leading to stockouts, overstocking, and poor demand forecasting.",
      solution: "Built predictive inventory system with real-time tracking, automated reordering, and demand forecasting using machine learning.",
      timeSaved: 80,
      workReduced: 72,
      costReduction: 60,
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="gradient-hero py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-4 max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold">Our Projects & Success Stories</h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-lg md:text-xl text-muted-foreground"
            >
              Real impact delivered through automation
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <AnimatedSection key={project.title} delay={index * 0.15}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="h-full hover:shadow-card-hover transition-all duration-300 hover:border-primary border-2 group">
                    <CardContent className="p-6 space-y-4">
                      <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                        {project.title}
                      </h3>

                      <div className="space-y-3">
                        <div>
                          <p className="text-xs font-semibold text-destructive mb-1">PROBLEM</p>
                          <p className="text-sm text-muted-foreground">{project.problem}</p>
                        </div>

                        <div>
                          <p className="text-xs font-semibold text-primary mb-1">SOLUTION</p>
                          <p className="text-sm text-muted-foreground">{project.solution}</p>
                        </div>
                      </div>

                      <div className="pt-4 border-t space-y-3">
                        <p className="text-xs font-semibold text-muted-foreground">IMPACT METRICS</p>
                        <div className="grid grid-cols-3 gap-2">
                          <motion.div 
                            whileHover={{ scale: 1.1 }}
                            className="text-center"
                          >
                            <div className="flex items-center justify-center mb-1">
                              <Clock className="text-transparent bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text" size={16} />
                            </div>
                            <p className="text-2xl font-bold bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text text-transparent">
                              <Counter end={project.timeSaved} suffix="%" />
                            </p>
                            <p className="text-xs text-muted-foreground">Time Saved</p>
                          </motion.div>
                          <motion.div 
                            whileHover={{ scale: 1.1 }}
                            className="text-center"
                          >
                            <div className="flex items-center justify-center mb-1">
                              <TrendingUp className="text-transparent bg-gradient-to-r from-gradient-pink to-gradient-slate bg-clip-text" size={16} />
                            </div>
                            <p className="text-2xl font-bold bg-gradient-to-r from-gradient-pink to-gradient-slate bg-clip-text text-transparent">
                              <Counter end={project.workReduced} suffix="%" />
                            </p>
                            <p className="text-xs text-muted-foreground">Work Reduced</p>
                          </motion.div>
                          <motion.div 
                            whileHover={{ scale: 1.1 }}
                            className="text-center"
                          >
                            <div className="flex items-center justify-center mb-1">
                              <DollarSign className="text-transparent bg-gradient-to-r from-gradient-slate to-gradient-blue bg-clip-text" size={16} />
                            </div>
                            <p className="text-2xl font-bold bg-gradient-to-r from-gradient-slate to-gradient-blue bg-clip-text text-transparent">
                              <Counter end={project.costReduction} suffix="%" />
                            </p>
                            <p className="text-xs text-muted-foreground">Cost Cut</p>
                          </motion.div>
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

      {/* Before-After Strip */}
      <section className="py-16 md:py-24 bg-section-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Transformation at a Glance</h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <AnimatedSection animation="slide-left">
              <Card className="h-full border-2 border-destructive/20">
                <CardContent className="p-8 space-y-4">
                  <h3 className="text-2xl font-bold text-destructive">Before Automation</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-destructive mr-2">×</span>
                      <span className="text-muted-foreground">Manual data entry consuming hours daily</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-destructive mr-2">×</span>
                      <span className="text-muted-foreground">High error rates and inconsistencies</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-destructive mr-2">×</span>
                      <span className="text-muted-foreground">Delayed response times</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-destructive mr-2">×</span>
                      <span className="text-muted-foreground">Team burnout from repetitive tasks</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-destructive mr-2">×</span>
                      <span className="text-muted-foreground">Limited scalability</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>

            <AnimatedSection animation="slide-right">
              <Card className="h-full border-2 border-primary/20">
                <CardContent className="p-8 space-y-4">
                  <h3 className="text-2xl font-bold text-primary">After Automation</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span className="text-muted-foreground">Automated workflows running 24/7</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span className="text-muted-foreground">99%+ accuracy and consistency</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span className="text-muted-foreground">Instant processing and responses</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span className="text-muted-foreground">Team focused on strategic work</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-primary mr-2">✓</span>
                      <span className="text-muted-foreground">Unlimited scalability</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 gradient-cta">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Want Similar Results for Your Business?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Let's discuss how we can automate your processes and deliver measurable results.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">Talk to Us</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Projects;
