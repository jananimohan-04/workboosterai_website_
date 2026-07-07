import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import {
  Truck,
  Factory,
  HeartPulse,
  Landmark,
  ShieldCheck,
  ShoppingBag,
  Scale,
  Building,
  ArrowRight
} from "lucide-react";

const Industries = () => {
  const industriesList = [
    {
      name: "Logistics",
      icon: Truck,
      description: "Automate container tracking, customs documentation processing, POD extraction, and carrier booking notifications.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      name: "Manufacturing",
      icon: Factory,
      description: "Streamline raw material invoice audits, automate vendor communication, track inventory alerts, and optimize logistics pipelines.",
      color: "from-purple-500 to-indigo-500"
    },
    {
      name: "Healthcare",
      icon: HeartPulse,
      description: "Optimize operational admin workflows, read insurance eligibility claims, automate patient booking alerts, and manage vendor invoice processing.",
      color: "from-green-500 to-emerald-500"
    },
    {
      name: "Banking",
      icon: Landmark,
      description: "Automate KYC document intake, read paper bank statements, match ledgers, and manage back-office system queries.",
      color: "from-orange-500 to-amber-500"
    },
    {
      name: "Insurance",
      icon: ShieldCheck,
      description: "Accelerate claim validation with AI OCR, extract driver records, classify client files, and automate claim updates to policyholders.",
      color: "from-red-500 to-rose-500"
    },
    {
      name: "Retail",
      icon: ShoppingBag,
      description: "Ingest vendor packing lists, reconcile wholesale invoices, automate product listings, and generate marketing copy variations.",
      color: "from-pink-500 to-pink-600"
    },
    {
      name: "Legal",
      icon: Scale,
      description: "Analyze legal contracts for clause variances, catalog client briefs, draft boilerplate contracts, and automate intake filing systems.",
      color: "from-violet-500 to-purple-600"
    },
    {
      name: "Government",
      icon: Building,
      description: "Automate application form ingestion, verify supporting documents, streamline public records filing, and scale citizen support routing.",
      color: "from-slate-600 to-slate-700"
    }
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
              Industries We Serve
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute bottom-0 left-0 h-1 bg-primary"
              ></motion.div>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              WorkBooster AI delivers specialized workflow automation across sector divisions, solving real-world data bottlenecks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {industriesList.map((industry, index) => {
              const Icon = industry.icon;
              return (
                <AnimatedSection key={industry.name} delay={index * 0.08}>
                  <motion.div
                    whileHover={{ scale: 1.03, y: -4 }}
                    transition={{ duration: 0.3 }}
                    className="h-full"
                  >
                    <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20 flex flex-col justify-between">
                      <CardContent className="p-6 space-y-4">
                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${industry.color} flex items-center justify-center text-white shadow-md`}>
                          <Icon size={24} />
                        </div>
                        <h3 className="text-xl font-bold text-gray-900">{industry.name}</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">{industry.description}</p>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 gradient-cta text-center">
        <div className="container mx-auto px-4">
          <AnimatedSection className="max-w-3xl mx-auto space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Don't See Your Industry Listed?</h2>
            <p className="text-lg text-muted-foreground">
              If your operations team relies on processing documents, copy-pasting data, or managing multi-step approval workflows, we can build a solution for you.
            </p>
            <Button size="lg" className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white" asChild>
              <Link to="/contact" className="inline-flex items-center gap-2">
                Ask Our Experts <ArrowRight size={16} />
              </Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Industries;
