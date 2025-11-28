import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Lightbulb, Zap, Target, Shield } from "lucide-react";

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "We constantly explore new AI technologies to deliver cutting-edge solutions.",
    },
    {
      icon: Zap,
      title: "Efficiency",
      description: "Every solution we build is designed to maximize productivity and minimize waste.",
    },
    {
      icon: Target,
      title: "Accuracy",
      description: "Precision and reliability are at the core of everything we automate.",
    },
    {
      icon: Shield,
      title: "Transparency",
      description: "Clear communication and honest reporting throughout every project.",
    },
  ];

  const timeline = [
    {
      year: "2020",
      title: "Idea Born",
      description: "Founded with a vision to make AI automation accessible to all businesses.",
    },
    {
      year: "2021",
      title: "First AI Bots Launched",
      description: "Deployed our first chatbots for e-commerce clients with 90% satisfaction rate.",
    },
    {
      year: "2022",
      title: "Scaling Workflows",
      description: "Expanded to workflow automation, serving 50+ businesses across industries.",
    },
    {
      year: "2023",
      title: "AI Automation Frameworks",
      description: "Built reusable frameworks enabling rapid deployment of custom AI solutions.",
    },
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Top Header */}
      <section className="gradient-hero py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-4 max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold">About WorkBooster AI Solutions</h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-lg md:text-xl text-muted-foreground"
            >
              Helping businesses grow with intelligent automation
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <AnimatedSection>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We help companies <span className="text-primary font-semibold relative">
                    <motion.span
                      initial={{ width: 0 }}
                      whileInView={{ width: "100%" }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="absolute bottom-0 left-0 h-0.5 bg-primary"
                    />
                    automate
                  </span> repetitive tasks, reduce manual work, and <span className="text-primary font-semibold">scale</span> faster using practical, reliable AI solutions.
                </p>
                <p className="text-muted-foreground">
                  From chatbots to complex workflow systems, we build automation that works seamlessly with your existing tools and processes.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="relative">
                <div className="w-full h-80 bg-gradient-to-br from-primary/20 to-primary/5 rounded-2xl flex items-center justify-center">
                  <div className="text-center space-y-2">
                    <div className="w-20 h-20 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Zap className="text-primary-foreground" size={40} />
                    </div>
                    <p className="text-2xl font-bold">500+</p>
                    <p className="text-muted-foreground">Automation Projects</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values Grid */}
      <section className="py-16 md:py-24 bg-section-light">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <AnimatedSection key={value.title} delay={index * 0.12}>
                <Card className="h-full text-center hover:shadow-glow transition-all duration-500 hover:-translate-y-3 group border-2 hover:border-transparent">
                  <CardContent className="p-6 space-y-4">
                    <motion.div
                      whileHover={{ scale: 1.15, rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-16 h-16 bg-gradient-to-br from-gradient-blue/20 via-gradient-pink/20 to-gradient-slate/20 rounded-full flex items-center justify-center mx-auto group-hover:gradient-logo group-hover:shadow-glow transition-all duration-500"
                    >
                      <value.icon className="text-transparent bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text group-hover:text-primary-foreground transition-all duration-300" size={32} />
                    </motion.div>
                    <h3 className="text-xl font-semibold group-hover:gradient-icon transition-all duration-300">{value.title}</h3>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From idea to industry leader in AI automation
            </p>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto relative">
            {/* Vertical Line */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 1.5 }}
              className="absolute left-8 top-0 w-0.5 bg-primary/30 hidden md:block"
            />

            <div className="space-y-12">
              {timeline.map((item, index) => (
                <AnimatedSection key={item.year} delay={index * 0.15} animation="slide-left">
                  <motion.div 
                    whileHover={{ scale: 1.02 }}
                    className="relative flex items-start gap-6"
                  >
                    <div className="hidden md:flex flex-col items-center">
                      <motion.div 
                        whileHover={{ scale: 1.1 }}
                        className="w-16 h-16 gradient-logo rounded-full flex items-center justify-center text-primary-foreground font-bold z-10 shadow-glow"
                      >
                        {item.year}
                      </motion.div>
                    </div>
                    <Card className="flex-1 hover:shadow-glow transition-all duration-500 hover:border-transparent border-2 group">
                      <CardContent className="p-6">
                        <div className="md:hidden mb-2">
                          <span className="inline-block px-3 py-1 gradient-logo text-primary-foreground rounded-full text-sm font-semibold shadow-glow">
                            {item.year}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold mb-2 group-hover:gradient-icon transition-all duration-300">{item.title}</h3>
                        <p className="text-muted-foreground">{item.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Strip */}
      <section className="py-16 md:py-24 gradient-cta">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Let's Build Your Automation System</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to transform your business with intelligent automation?
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">Contact Us</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default About;
