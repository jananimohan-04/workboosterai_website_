import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { Users, Calendar, Award, Rocket, CheckCircle2, ArrowRight } from "lucide-react";

const DedicatedAITeams = () => {
  const benefits = [
    {
      icon: Users,
      title: "Top AI Engineering Talent",
      description: "Get access to specialized engineers skilled in LLM fine-tuning, retrieval-augmented generation (RAG), vector databases, agentic frameworks, and AI pipeline orchestration.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Rocket,
      title: "Rapid Integration & Onboarding",
      description: "Our engineers integrate smoothly with your existing product managers, Git workflows, Slack/Teams communication channels, and agile sprint planning from day one.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Calendar,
      title: "Flexible Scaling",
      description: "Scale your development resources up or down depending on project roadmap stages, launch milestones, or changing business requirements without overhead burdens.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: Award,
      title: "Architect-Level Supervision",
      description: "All engineers operate under senior enterprise solution architects, ensuring all code, security practices, and infrastructure schemas meet production standards.",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  const valueProps = [
    "Zero recruitment time and immediate project kick-off",
    "Expertise in state-of-the-art frameworks: LangChain, LangGraph, MCP, etc.",
    "Engineers fully managed with structured reporting and code delivery",
    "Substantial cost savings compared to setting up an internal R&D unit",
    "IP protection and fully documented, transition-ready code repositories"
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
              Dedicated AI Engineering Teams
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute bottom-0 left-0 h-1 bg-primary"
              ></motion.div>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Scale your projects with experienced AI engineers working as an extension of your team.
            </p>
            <div className="pt-4">
              <Button size="lg" className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white" asChild>
                <Link to="/contact">Hire AI Engineers</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Extend Your Team with Us?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Accelerate your engineering roadmap with professional development capacity.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <AnimatedSection key={benefit.title} delay={index * 0.1}>
                  <motion.div whileHover={{ y: -6 }} transition={{ duration: 0.3 }}>
                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
                      <CardContent className="p-8 space-y-4">
                        <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center text-white shadow-lg`}>
                          <Icon size={28} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{benefit.title}</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">{benefit.description}</p>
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
                <h2 className="text-3xl font-bold text-gray-900 mb-6">Immediate Development Scale</h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Avoid long sourcing cycles, recruiter fees, and developer onboarding delays. Our engineers are pre-vetted, production-tested, and ready to plug in.
                </p>
                <Button className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white" asChild>
                  <Link to="/contact" className="inline-flex items-center gap-2">
                    Build Your Team <ArrowRight size={16} />
                  </Link>
                </Button>
              </AnimatedSection>

              <AnimatedSection delay={0.1}>
                <div className="space-y-4">
                  {valueProps.map((prop, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ x: 6 }}
                      className="flex items-start gap-3 p-4 bg-white rounded-xl shadow-sm border border-gray-100"
                    >
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 font-medium text-sm leading-relaxed">{prop}</span>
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
            <h2 className="text-3xl md:text-4xl font-bold">Need Experienced AI Developers?</h2>
            <p className="text-lg text-muted-foreground">
              Contact us with your technical requirements, and let's set up an interview to match you with the right developers.
            </p>
            <Button size="lg" className="bg-[#e02b20] hover:bg-[#c0251b] text-white" asChild>
              <Link to="/contact">Discuss Resource Needs</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default DedicatedAITeams;
