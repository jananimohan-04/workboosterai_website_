import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Mail, Phone, MapPin, CheckCircle2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    toast({
      title: "Message sent!",
      description: "We'll get back to you within 24 hours.",
    });

    setTimeout(() => {
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen pt-16">
      {/* Header */}
      <section className="gradient-hero py-16 md:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
        <div className="container mx-auto px-4 relative">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-4 max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold">Get in Touch</h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-lg md:text-xl text-muted-foreground"
            >
              Our team responds within 24 hours
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Details */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Form */}
            <AnimatedSection>
              <Card className="border-t-4 border-t-primary shadow-card">
                <CardContent className="p-8">
                  {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                      >
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          required
                          className="mt-2 focus:ring-2 focus:ring-primary"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@company.com"
                          required
                          className="mt-2 focus:ring-2 focus:ring-primary"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          className="mt-2 focus:ring-2 focus:ring-primary"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        <Label htmlFor="company">Company Name</Label>
                        <Input
                          id="company"
                          placeholder="Your Company"
                          className="mt-2 focus:ring-2 focus:ring-primary"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        <Label htmlFor="message">Your Message</Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us about your automation needs..."
                          rows={5}
                          required
                          className="mt-2 focus:ring-2 focus:ring-primary"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                      >
                        <Button 
                          type="submit" 
                          size="lg" 
                          className="w-full hover:scale-105 transition-transform"
                        >
                          Send Message
                        </Button>
                      </motion.div>
                    </form>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="text-center py-12 space-y-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      >
                        <CheckCircle2 className="mx-auto text-primary" size={64} />
                      </motion.div>
                      <h3 className="text-2xl font-bold">Message Sent!</h3>
                      <p className="text-muted-foreground">
                        We've received your message and will get back to you within 24 hours.
                      </p>
                      {/* Confetti effect with tiny blue dots */}
                      {[...Array(20)].map((_, i) => (
                        <motion.div
                          key={i}
                          className="absolute w-2 h-2 bg-primary rounded-full"
                          initial={{
                            x: 0,
                            y: 0,
                            opacity: 1,
                          }}
                          animate={{
                            x: Math.random() * 200 - 100,
                            y: Math.random() * 200 - 100,
                            opacity: 0,
                          }}
                          transition={{
                            duration: 1,
                            delay: i * 0.05,
                          }}
                          style={{
                            left: "50%",
                            top: "30%",
                          }}
                        />
                      ))}
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </AnimatedSection>

            {/* Contact Details */}
            <AnimatedSection delay={0.2} animation="slide-left">
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-bold mb-4">Let's Talk Automation</h2>
                  <p className="text-muted-foreground">
                    Whether you have a specific project in mind or just want to explore how automation can help your business, we're here to help.
                  </p>
                </div>

                <div className="space-y-6">
                  <motion.div
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="flex items-start space-x-4 hover:shadow-glow rounded-lg p-3 -ml-3 transition-all duration-300"
                  >
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-12 h-12 bg-gradient-to-br from-gradient-blue/20 to-gradient-pink/20 rounded-lg flex items-center justify-center flex-shrink-0 hover:gradient-logo hover:shadow-glow transition-all duration-500"
                    >
                      <Mail className="text-transparent bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text" size={24} />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold mb-1">Email</h3>
                      <p className="text-muted-foreground">hello@workbooster.ai</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="flex items-start space-x-4 hover:shadow-glow rounded-lg p-3 -ml-3 transition-all duration-300"
                  >
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-12 h-12 bg-gradient-to-br from-gradient-pink/20 to-gradient-slate/20 rounded-lg flex items-center justify-center flex-shrink-0 hover:gradient-logo hover:shadow-glow transition-all duration-500"
                    >
                      <Phone className="text-transparent bg-gradient-to-r from-gradient-pink to-gradient-slate bg-clip-text" size={24} />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold mb-1">Phone</h3>
                      <p className="text-muted-foreground">+1 (555) 123-4567</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="flex items-start space-x-4 hover:shadow-glow rounded-lg p-3 -ml-3 transition-all duration-300"
                  >
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.5 }}
                      className="w-12 h-12 bg-gradient-to-br from-gradient-slate/20 to-gradient-blue/20 rounded-lg flex items-center justify-center flex-shrink-0 hover:gradient-logo hover:shadow-glow transition-all duration-500"
                    >
                      <MapPin className="text-transparent bg-gradient-to-r from-gradient-slate to-gradient-blue bg-clip-text" size={24} />
                    </motion.div>
                    <div>
                      <h3 className="font-semibold mb-1">Location</h3>
                      <p className="text-muted-foreground">San Francisco, CA</p>
                    </div>
                  </motion.div>
                </div>

                <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                  <CardContent className="p-6">
                    <h3 className="font-semibold mb-2">Average Response Time</h3>
                    <p className="text-3xl font-bold text-primary mb-2">{"<"} 24 hours</p>
                    <p className="text-sm text-muted-foreground">
                      We typically respond to all inquiries within one business day
                    </p>
                  </CardContent>
                </Card>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 md:py-24 gradient-cta">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Let's Automate Your Business Today</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of businesses already saving time and scaling with our AI solutions.
            </p>
            <Button size="lg" variant="outline" asChild>
              <Link to="/projects">View Our Work</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Contact;
