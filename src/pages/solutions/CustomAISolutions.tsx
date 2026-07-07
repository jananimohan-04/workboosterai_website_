import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Code, Database, Plug, Zap, CheckCircle2, ArrowRight } from "lucide-react";

const CustomAISolutions = () => {
  const offerings = [
    {
      icon: Code,
      title: "Intelligent Custom Applications",
      description: "Build bespoke applications powered by advanced LLMs, vision algorithms, or custom-trained models that solve your unique business challenges.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Zap,
      title: "Process Automation Pipelines",
      description: "Automate complex, multi-step workflows. We construct intelligent agents that can review, synthesize, decide, and act autonomously.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Plug,
      title: "Enterprise System Integration",
      description: "Embed AI capabilities directly into your existing ERP, CRM, databases, or legacy backend software systems using secure APIs.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Database,
      title: "Custom Data & RAG Pipelines",
      description: "Harness your private corporate data. We implement vector search and Retrieval-Augmented Generation (RAG) to securely answer internal knowledge questions.",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  const outcomes = [
    "Proprietary AI assets designed specifically for your workflows",
    "Enhanced output accuracy and significant reduction in manual labor",
    "Seamless connection between isolated tools and databases",
    "End-to-end security and compliance with enterprise standards",
    "Scalable, future-proof software architecture engineered to grow"
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Header */}
      <section className="gradient-hero py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6 max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold relative inline-block">
              Custom AI Solutions
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute bottom-0 left-0 h-1 bg-primary"
              ></motion.div>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Build intelligent applications, automate business processes, integrate AI into existing systems, and streamline operations.
            </p>
            <div className="pt-4">
              <Button size="lg" className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white" asChild>
                <Link to="/contact">Get a Custom Quote</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offerings Grid */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Engineering Capabilities</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We design, build, and deploy production-grade software solutions with AI at the core.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {offerings.map((offering, index) => {
              const Icon = offering.icon;
              return (
                <AnimatedSection key={offering.title} delay={index * 0.1}>
                  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
                      <CardContent className="p-8 space-y-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${offering.gradient} flex items-center justify-center text-white shadow-lg`}>
                          <Icon size={28} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{offering.title}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">{offering.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expected Outcomes */}
      <section className="py-16 md:py-24 bg-muted/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <AnimatedSection>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Why Build Custom?</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Off-the-shelf AI models are great, but they lack context about your specific business operations, internal terminology, and proprietary data. Custom solutions bridge this gap to deliver precise outcomes.
                </p>
                <Button className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white" asChild>
                  <Link to="/contact" className="inline-flex items-center gap-2">
                    Consult Our Engineers <ArrowRight size={16} />
                  </Link>
                </Button>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="space-y-4">
                  {outcomes.map((outcome, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ x: 6 }}
                      className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-medium text-sm leading-relaxed">{outcome}</span>
                    </motion.div>
                  ))}
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 gradient-cta text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Have a Process to Automate?</h2>
            <p className="text-lg text-muted-foreground">
              Let us analyze your workflow and propose a tailored AI system that handles the heavy lifting for your operations team.
            </p>
            <Button size="lg" className="bg-[#e02b20] hover:bg-[#c0251b] text-white" asChild>
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default CustomAISolutions;
