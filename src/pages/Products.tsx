import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import {
  Bot,
  Workflow,
  Plug,
  Share2,
  Brain,
  Settings,
  ArrowRight
} from "lucide-react";
import kssLogo from "@/assets/kss-roadways-logo.jpg";
import dhiLogo from "@/assets/dhi-creative-logo.jpg";

const Services = () => {
  const products = [
    {
      title: "BoostEntryAI",
      description: "BoostEntryAI eliminates manual data entry by automatically extracting data from invoices, PODs, receipts, purchase orders, and payment advice — and pushing it directly into ERP/CRM systems.",
      icon: Bot,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Your Entire Business in One Daily WhatsApp Message",
      description: "Every morning at 9 AM, your CEO Dashboard AI delivers a clean summary of your company’s key metrics — across ERP, CRM, finance, sales, and operations.",
      icon: Workflow,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "Ad ROI Intelligence Dashboard",
      description: "A powerful ROI dashboard for businesses running ads across Google, Meta, or local platforms. It tracks the full journey: Lead → Consultation → Payment → Profit → Purchase Balance",
      icon: Plug,
      gradient: "from-orange-500 to-red-500",
    },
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
            className="text-center space-y-4 max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold relative inline-block">
              Our Products
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="absolute bottom-0 left-0 h-1 bg-primary"
              ></motion.div>
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="text-lg md:text-xl text-muted-foreground"
            >
              AI-powered automation solutions designed for modern businesses
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Product Cards Grid */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => {
              const IconComponent = product.icon;
              return (
                <AnimatedSection key={product.title} delay={index * 0.1}>
                  <motion.div
                    whileHover={{ y: -8 }}
                    transition={{ duration: 0.3 }}
                  >
                    <Card className="h-full hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/20">
                      <CardContent className="p-8 flex flex-col items-center text-center space-y-6">
                        {/* Icon */}
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                          className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${product.gradient} flex items-center justify-center shadow-lg`}
                        >
                          <IconComponent className="w-10 h-10 text-white" />
                        </motion.div>

                        {/* Title */}
                        <h3 className="text-2xl font-bold text-foreground">
                          {product.title}
                        </h3>

                        {/* Description */}
                        <p className="text-muted-foreground leading-relaxed flex-grow">
                          {product.description}
                        </p>

                        {/* Learn More Button */}
                        <motion.div
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-full"
                        >
                          <Button
                            variant="outline"
                            className="w-full group hover:bg-gradient-to-r hover:from-gradient-blue hover:to-gradient-pink hover:text-white transition-all duration-300"
                            asChild
                          >
                            <Link to="/contact" className="flex items-center justify-center gap-2">
                              Learn More
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                          </Button>
                        </motion.div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why WorkBooster AI */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why WorkBooster AI</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Real-world B2B automation expertise with proven results
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              "Real-world B2B automation expertise",
              "Products proven with actual customers",
              "Fast implementation",
              "Custom-built workflows",
              "High accuracy & reliability",
              "Measurable ROI from day one",
              "Strong support & monitoring"
            ].map((feature, index) => (
              <AnimatedSection key={feature} delay={index * 0.08}>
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

      {/* Trusted Companies Section */}
      <section className="py-12 md:py-16 bg-background">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center space-y-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-muted-foreground">
              Trusted by innovative companies worldwide
            </h2>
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

      {/* CTA Section */}
      <section className="py-16 md:py-24 gradient-cta">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              Ready to Transform Your Business?
            </h2>
            <p className="text-lg text-muted-foreground">
              Schedule a free consultation to discover how our AI automation products can streamline your operations and boost productivity.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button size="lg" className="shadow-glow" asChild>
                <a href="https://calendly.com/workboosterai/wb-ai-automation-discovery-call" target="_blank" rel="noopener noreferrer">Schedule a Discovery Call</a>
              </Button>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Services;
