import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Mail, Phone, MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const Contact = () => {
  // UTM and Page Tracking States
  const [utmParams, setUtmParams] = useState({
    utmSource: "",
    utmMedium: "",
    utmCampaign: ""
  });
  const [landingPageUrl, setLandingPageUrl] = useState("");

  // Form States
  const [formData, setFormData] = useState({
    fullName: "",
    companyName: "",
    mobileNumber: "",
    employeeCount: "",
    monthlyRevenue: "N/A",
    repetitiveProcess: "",
    hoursSpent: "N/A",
    willingToInvest: "",
    processDescription: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Capture UTM parameters and URL on mount
  useEffect(() => {
    setLandingPageUrl(window.location.href);
    const params = new URLSearchParams(window.location.search);
    setUtmParams({
      utmSource: params.get("utm_source") || "",
      utmMedium: params.get("utm_medium") || "",
      utmCampaign: params.get("utm_campaign") || ""
    });
  }, []);

  // Form Validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.fullName.trim()) newErrors.fullName = "Full name is required";
    if (!formData.companyName.trim()) newErrors.companyName = "Company name is required";
    
    // Indian Mobile Number validation (10 digits starting with 6-9)
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!formData.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    } else if (!mobileRegex.test(formData.mobileNumber.trim())) {
      newErrors.mobileNumber = "Enter a valid 10-digit Indian mobile number";
    }

    if (!formData.employeeCount) newErrors.employeeCount = "Select number of employees";
    if (!formData.repetitiveProcess) newErrors.repetitiveProcess = "Select biggest repetitive process";
    if (!formData.willingToInvest) newErrors.willingToInvest = "Select implementation timeline";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Input Handlers
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;

    if (name === 'mobileNumber') {
      const hasNonDigits = /\D/.test(value);
      const cleanValue = value.replace(/\D/g, '').slice(0, 10);
      
      setFormData(prev => ({ ...prev, [name]: cleanValue }));

      if (hasNonDigits) {
        setErrors(prev => ({ ...prev, mobileNumber: "Only numbers are allowed" }));
      } else {
        setErrors(prev => {
          const updated = { ...prev };
          delete updated.mobileNumber;
          return updated;
        });
      }
      return;
    }

    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors(prev => {
        const updated = { ...prev };
        delete updated[name];
        return updated;
      });
    }
  };

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fill all required fields correctly.");
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        ...formData,
        ...utmParams,
        landingPageUrl
      };

      const response = await fetch("/api/leads/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();
      if (result.success) {
        setIsSubmitted(true);
        toast.success("Audit booked successfully!");
      } else {
        toast.error(result.message || "Failed to submit. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting lead:", error);
      toast.error("Something went wrong. Please check your connection.");
    } finally {
      setIsSubmitting(false);
    }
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
              Our team responds within 24 business hours
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Form & Details */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-12 gap-12 max-w-6xl mx-auto items-start">
            
            {/* Form Column */}
            <div className="md:col-span-7">
              <AnimatedSection>
                <Card className="border-t-4 border-t-primary shadow-card">
                  <CardContent className="p-8">
                    {!isSubmitted ? (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="mb-4">
                          <h2 className="text-xl font-bold text-gray-900">
                            Book Your Free AI Automation Audit
                          </h2>
                          <p className="text-sm text-muted-foreground mt-1">
                            Automate repetitive tasks, reduce manual work, and save hours every week.
                          </p>
                        </div>

                        {/* Full Name */}
                        <div>
                          <Label htmlFor="fullName" className="text-xs font-bold uppercase tracking-wider text-gray-700">Full Name *</Label>
                          <Input
                            id="fullName"
                            name="fullName"
                            value={formData.fullName}
                            onChange={handleChange}
                            placeholder="e.g. Rahul Sharma"
                            className={`mt-2 focus:ring-2 focus:ring-primary ${errors.fullName ? 'border-red-500' : ''}`}
                          />
                          {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
                        </div>

                        {/* Company Name */}
                        <div>
                          <Label htmlFor="companyName" className="text-xs font-bold uppercase tracking-wider text-gray-700">Company Name *</Label>
                          <Input
                            id="companyName"
                            name="companyName"
                            value={formData.companyName}
                            onChange={handleChange}
                            placeholder="e.g. Acme Tech Solutions"
                            className={`mt-2 focus:ring-2 focus:ring-primary ${errors.companyName ? 'border-red-500' : ''}`}
                          />
                          {errors.companyName && <p className="text-xs text-red-500 mt-1">{errors.companyName}</p>}
                        </div>

                        {/* Mobile Number */}
                        <div>
                          <Label htmlFor="mobileNumber" className="text-xs font-bold uppercase tracking-wider text-gray-700">Mobile Number *</Label>
                          <div className="relative mt-2">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-bold text-gray-400">+91</span>
                            <Input
                              id="mobileNumber"
                              name="mobileNumber"
                              value={formData.mobileNumber}
                              onChange={handleChange}
                              placeholder="9876543210"
                              className={`pl-12 focus:ring-2 focus:ring-primary ${errors.mobileNumber ? 'border-red-500' : ''}`}
                            />
                          </div>
                          {errors.mobileNumber && <p className="text-xs text-red-500 mt-1">{errors.mobileNumber}</p>}
                        </div>

                        {/* Number of Employees */}
                        <div>
                          <Label htmlFor="employeeCount" className="text-xs font-bold uppercase tracking-wider text-gray-700">Number of Employees *</Label>
                          <select
                            id="employeeCount"
                            name="employeeCount"
                            value={formData.employeeCount}
                            onChange={handleChange}
                            className={`w-full bg-white border ${errors.employeeCount ? 'border-red-500' : 'border-input'} rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary mt-2 h-10`}
                          >
                            <option value="" disabled>Select Range</option>
                            <option value="1–10">1–10</option>
                            <option value="11–25">11–25</option>
                            <option value="26–50">26–50</option>
                            <option value="51–100">51–100</option>
                            <option value="100+">100+</option>
                          </select>
                          {errors.employeeCount && <p className="text-xs text-red-500 mt-1">{errors.employeeCount}</p>}
                        </div>

                        {/* Biggest Repetitive Process */}
                        <div>
                          <Label htmlFor="repetitiveProcess" className="text-xs font-bold uppercase tracking-wider text-gray-700">Biggest Repetitive Process *</Label>
                          <select
                            id="repetitiveProcess"
                            name="repetitiveProcess"
                            value={formData.repetitiveProcess}
                            onChange={handleChange}
                            className={`w-full bg-white border ${errors.repetitiveProcess ? 'border-red-500' : 'border-input'} rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary mt-2 h-10`}
                          >
                            <option value="" disabled>Select Process</option>
                            <option value="Data Entry">Data Entry</option>
                            <option value="Customer Follow-ups">Customer Follow-ups</option>
                            <option value="Service Verification">Service Verification</option>
                            <option value="Invoice Processing">Invoice Processing</option>
                            <option value="Report Generation">Report Generation</option>
                            <option value="Approval Workflow">Approval Workflow</option>
                            <option value="Document Verification">Document Verification</option>
                            <option value="Other">Other</option>
                          </select>
                          {errors.repetitiveProcess && <p className="text-xs text-red-500 mt-1">{errors.repetitiveProcess}</p>}
                        </div>

                        {/* Implementation Timeline */}
                        <div>
                          <Label htmlFor="willingToInvest" className="text-xs font-bold uppercase tracking-wider text-gray-700">Implementation Timeline *</Label>
                          <select
                            id="willingToInvest"
                            name="willingToInvest"
                            value={formData.willingToInvest}
                            onChange={handleChange}
                            className={`w-full bg-white border ${errors.willingToInvest ? 'border-red-500' : 'border-input'} rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary mt-2 h-10`}
                          >
                            <option value="" disabled>Select Option</option>
                            <option value="Immediately">Immediately</option>
                            <option value="Within 1 Month">Within 1 Month</option>
                            <option value="Within 3 Months">Within 3 Months</option>
                            <option value="Just Exploring">Just Exploring</option>
                          </select>
                          {errors.willingToInvest && <p className="text-xs text-red-500 mt-1">{errors.willingToInvest}</p>}
                        </div>

                        {/* Process Description / Your Message */}
                        <div>
                          <Label htmlFor="processDescription" className="text-xs font-bold uppercase tracking-wider text-gray-700">Tell us about your automation needs (Optional)</Label>
                          <Textarea
                            id="processDescription"
                            name="processDescription"
                            value={formData.processDescription}
                            onChange={handleChange}
                            placeholder="Tell us about the repetitive tasks or bottlenecks you want to solve..."
                            rows={4}
                            className="mt-2 focus:ring-2 focus:ring-primary"
                          />
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          disabled={isSubmitting}
                          className="w-full bg-[#3c59e7] hover:bg-[#2d48d6] text-white flex items-center justify-center gap-2"
                        >
                          {isSubmitting ? "Submitting..." : "Book A Call"} <ArrowRight size={16} />
                        </Button>
                      </form>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-12 space-y-4"
                      >
                        <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto text-green-600">
                          <CheckCircle2 size={40} />
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900">Request Submitted!</h3>
                        <p className="text-muted-foreground text-sm">
                          Our team will review your requirements and get in touch within 24 business hours to schedule your free AI Automation Audit.
                        </p>
                      </motion.div>
                    )}
                  </CardContent>
                </Card>
              </AnimatedSection>
            </div>

            {/* Contact Details Column */}
            <div className="md:col-span-5 space-y-8">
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
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Mail className="text-primary" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1 text-gray-900">Email</h3>
                        <p className="text-muted-foreground text-sm">sales@workboosterai.com</p>
                      </div>
                    </motion.div>

                    <motion.div
                      whileHover={{ x: 10, scale: 1.02 }}
                      className="flex items-start space-x-4 hover:shadow-glow rounded-lg p-3 -ml-3 transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="text-[#3c59e7]" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1 text-gray-900">Phone</h3>
                        <p className="text-muted-foreground text-sm">+91 8122784236</p>
                      </div>
                    </motion.div>

                    <motion.div
                      whileHover={{ x: 10, scale: 1.02 }}
                      className="flex items-start space-x-4 hover:shadow-glow rounded-lg p-3 -ml-3 transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MapPin className="text-[#3c59e7]" size={24} />
                      </div>
                      <div>
                        <h3 className="font-semibold mb-1 text-gray-900">Location</h3>
                        <p className="text-muted-foreground text-sm">Chennai, India</p>
                      </div>
                    </motion.div>
                  </div>

                  <Card className="bg-gradient-to-br from-primary/5 to-primary/10 border-primary/20">
                    <CardContent className="p-6">
                      <h3 className="font-semibold mb-2 text-gray-900">Average Response Time</h3>
                      <p className="text-3xl font-bold text-primary mb-2">{"<"} 24 hours</p>
                      <p className="text-sm text-muted-foreground">
                        We typically respond to all inquiries within one business day.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </AnimatedSection>
            </div>

          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-16 md:py-24 bg-gray-50 border-t border-gray-100">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Let's Automate Your Business Today</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join hundreds of businesses already saving time and scaling with our AI solutions.
            </p>
            <Button size="lg" className="bg-[#3c59e7] hover:bg-[#2d48d6] text-white" asChild>
              <Link to="/platforms">Explore Our Platforms</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Contact;
