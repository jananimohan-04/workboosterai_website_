import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import {
  DollarSign,
  Users,
  Clock,
  AlertTriangle,
  TrendingUp,
  Target,
  BarChart3,
  CheckCircle,
  Briefcase
} from "lucide-react";

const About = () => {
  const solutions = [
    {
      title: "Faster Billing & Cash Flow",
      description: "Invoices get processed instantly and pushed into ERP automatically.",
      outcome: "Money comes in faster → healthier cash flow → higher monthly revenue.",
      icon: DollarSign,
      bgColor: "bg-blue-500",
      emoji: "🟦"
    },
    {
      title: "Lower Manpower Cost",
      description: "AI handles repetitive admin tasks, data entry, and reporting.",
      outcome: "Same work with fewer staff → direct cost savings.",
      icon: Users,
      bgColor: "bg-green-500",
      emoji: "🟩"
    },
    {
      title: "Zero Operational Delays",
      description: "Follow-ups, statuses, reminders, and daily updates run automatically.",
      outcome: "No delays in delivery, approvals, or processing — smoother operations.",
      icon: Clock,
      bgColor: "bg-orange-500",
      emoji: "🟧"
    },
    {
      title: "Prevent Losses With Early Alerts",
      description: "AI flags profit dips, payment issues, stock shortages, and delays.",
      outcome: "Fix problems early → avoid operational loss.",
      icon: AlertTriangle,
      bgColor: "bg-purple-500",
      emoji: "🟪"
    },
    {
      title: "Higher Team Productivity",
      description: "Your team spends time on customer service, operations, and revenue tasks — not manual work.",
      outcome: "More output without increasing headcount.",
      icon: TrendingUp,
      bgColor: "bg-red-500",
      emoji: "🟥"
    },
    {
      title: "Better Sales Conversions",
      description: "AI-driven follow-ups and reminders ensure no lead is missed.",
      outcome: "More meetings → more conversions → higher revenue.",
      icon: Target,
      bgColor: "bg-yellow-500",
      emoji: "🟨"
    },
    {
      title: "Real ROI From Marketing Spend",
      description: "Know exactly which ads make profit and which burn money.",
      outcome: "Stop waste → scale winning ads → multiply your ROI.",
      icon: BarChart3,
      bgColor: "bg-amber-700",
      emoji: "🟫"
    },
    {
      title: "Error-Free Operations",
      description: "AI ensures precise data entry and reporting.",
      outcome: "Zero mistakes → no revenue leakage → improved profitability.",
      icon: CheckCircle,
      bgColor: "bg-slate-800",
      emoji: "⬛"
    },
    {
      title: "Faster CEO Decision-Making",
      description: "Daily business summaries delivered automatically every morning.",
      outcome: "Leaders make faster, sharper decisions → business moves quicker.",
      icon: Briefcase,
      bgColor: "bg-amber-600",
      emoji: "🟫"
    }
  ];

  const benefits = [
    "Save time",
    "Reduce cost",
    "Prevent loss",
    "Improve cash flow",
    "Increase revenue",
    "Boost team productivity",
    "Grow profit margins"
  ];

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Header */}
      <section className="gradient-hero py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-6 max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
              Solutions & Use Cases
            </h1>
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-2xl md:text-3xl font-semibold text-primary"
            >
              Where Our AI Increases Productivity & Profitability
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto"
            >
              Every business has processes that consume time, increase cost, and reduce profit.
              WorkBooster AI identifies these gaps and automates them using AI — improving efficiency, accuracy, and revenue.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="text-lg font-semibold"
            >
              Here are the top real-world areas where we deliver impact:
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
            {solutions.map((solution, index) => {
              const IconComponent = solution.icon;
              return (
                <AnimatedSection key={solution.title} delay={index * 0.08}>
                  <motion.div
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/30 group">
                      <CardContent className="p-6 space-y-4">
                        {/* Icon and Number */}
                        <div className="flex items-center gap-4">
                          <motion.div
                            whileHover={{ scale: 1.1, rotate: 5 }}
                            transition={{ duration: 0.3 }}
                            className={`w-16 h-16 rounded-xl ${solution.bgColor} flex items-center justify-center shadow-lg`}
                          >
                            <IconComponent className="w-8 h-8 text-white" />
                          </motion.div>
                          <span className="text-4xl font-bold text-muted-foreground/30">
                            {index + 1}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                          {solution.title}
                        </h3>

                        {/* Description */}
                        <p className="text-muted-foreground text-sm leading-relaxed">
                          {solution.description}
                        </p>

                        {/* Outcome */}
                        <div className="pt-2 border-t border-border">
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-1">
                            Outcome
                          </p>
                          <p className="text-sm font-medium text-foreground leading-relaxed">
                            {solution.outcome}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* In Simple Terms Section */}
      <section className="py-16 md:py-24 gradient-cta">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-4xl mx-auto">
            <div className="text-center space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                In Simple Terms:
              </h2>
              <p className="text-xl md:text-2xl font-semibold">
                We use AI to help your business:
              </p>

              {/* Benefits Grid */}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 pt-4">
                {benefits.map((benefit, index) => (
                  <motion.div
                    key={benefit}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    <Card className="bg-background/80 backdrop-blur hover:shadow-glow transition-all duration-300 border-2 hover:border-primary">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-primary flex-shrink-0"></div>
                          <p className="font-semibold text-foreground text-left">
                            {benefit}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default About;
