import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { 
  Building2, 
  Users, 
  Clock, 
  IndianRupee, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  HelpCircle,
  Cpu,
  Zap,
  ShieldCheck
} from "lucide-react";

export default function AutomationOpportunities() {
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
    monthlyRevenue: "",
    repetitiveProcess: "",
    hoursSpent: "",
    willingToInvest: "",
    processDescription: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const formRef = useRef<HTMLDivElement>(null);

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      toast.error("Please fill all required fields correctly.");
      const firstErrorKey = Object.keys(errors)[0];
      const element = document.getElementsByName(firstErrorKey)[0];
      if (element) element.focus();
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
        window.scrollTo({ top: 0, behavior: "smooth" });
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
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-[#3c59e7] selection:text-white relative overflow-hidden pb-20">
      
      {/* Animated Light Background Glows */}
      <motion.div 
        animate={{
          scale: [1, 1.15, 1],
          x: [0, 40, 0],
          y: [0, -30, 0]
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" 
      />
      <motion.div 
        animate={{
          scale: [1.15, 1, 1.15],
          x: [0, -40, 0],
          y: [0, 30, 0]
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute bottom-[10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-500/5 blur-[120px] pointer-events-none" 
      />

      {/* Light Theme Header */}
      <header className="border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link
            to="/"
            className="flex items-center space-x-3 group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-9 h-9 flex items-center justify-center">
              <img src={logo} alt="WorkBooster AI" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-xl text-slate-900 tracking-tight">
              WorkBooster<span className="text-[#3c59e7]">AI</span>
            </span>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 md:pt-16 relative z-10">
        
        {isSubmitted ? (
          /* THANK YOU VIEW (LIGHT THEME) */
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto text-center py-16 px-8 bg-white border border-slate-200/80 rounded-3xl shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-green-500/5 rounded-full blur-2xl pointer-events-none" />
            <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-6 shadow-md shadow-green-500/10">
              <CheckCircle2 className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight mb-4">
              Thank you for your interest!
            </h1>
            <p className="text-slate-600 leading-relaxed max-w-lg mx-auto mb-8 text-sm">
              Our expert automation team will review your requirements and contact you within{" "}
              <span className="text-[#3c59e7] font-semibold">24 business hours</span> to schedule your free AI Automation Audit.
            </p>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200/60 inline-flex flex-col gap-3.5 text-left w-full max-w-md">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">What happens next?</h4>
              <div className="flex gap-3 text-xs text-slate-600 font-medium">
                <span className="w-5 h-5 rounded-full bg-indigo-50 text-[#3c59e7] border border-indigo-100 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">1</span>
                <span>We analyze your specified repetitive process to identify bottleneck areas.</span>
              </div>
              <div className="flex gap-3 text-xs text-slate-600 font-medium">
                <span className="w-5 h-5 rounded-full bg-indigo-50 text-[#3c59e7] border border-indigo-100 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">2</span>
                <span>We construct a custom AI solution outline with exact cost savings.</span>
              </div>
            </div>
          </motion.div>
        ) : (
          /* CENTRED FORM VIEW (LIGHT THEME) */
          <div className="max-w-xl mx-auto w-full">
            
            {/* FORM CONTAINER */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              ref={formRef} 
              className="w-full"
            >
              <div className="bg-white border border-slate-200/80 p-8 sm:p-10 rounded-3xl shadow-xl relative">
                <div className="absolute top-0 right-10 -translate-y-1/2 w-20 h-20 bg-indigo-500/5 rounded-full blur-xl pointer-events-none" />
                
                <div className="mb-8 text-center sm:text-left">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                    Book Your Free AI Automation Audit
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-2 leading-relaxed">
                    Automate repetitive tasks, reduce manual work, and save lakhs every year with AI Automation.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Full Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      Full Name *
                    </label>
                    <input 
                      type="text" 
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g. Rahul Sharma"
                      className={`w-full bg-slate-50 border ${errors.fullName ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-[#3c59e7] focus:ring-[#3c59e7]/10 focus:bg-white'} rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 transition-all`}
                    />
                    {errors.fullName && <p className="text-xs text-red-500 mt-1 font-medium">{errors.fullName}</p>}
                  </div>

                  {/* Company Name */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      Company Name *
                    </label>
                    <input 
                      type="text" 
                      name="companyName"
                      value={formData.companyName}
                      onChange={handleChange}
                      placeholder="e.g. Acme Tech Solutions"
                      className={`w-full bg-slate-50 border ${errors.companyName ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-[#3c59e7] focus:ring-[#3c59e7]/10 focus:bg-white'} rounded-xl px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 transition-all`}
                    />
                    {errors.companyName && <p className="text-xs text-red-500 mt-1 font-medium">{errors.companyName}</p>}
                  </div>

                  {/* Mobile Number */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      Mobile Number *
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-bold text-slate-450">+91</span>
                      <input 
                        type="text" 
                        name="mobileNumber"
                        value={formData.mobileNumber}
                        onChange={handleChange}
                        placeholder="9876543210"
                        className={`w-full bg-slate-50 border ${errors.mobileNumber ? 'border-red-500 focus:ring-red-500/20' : 'border-slate-200 focus:border-[#3c59e7] focus:ring-[#3c59e7]/10 focus:bg-white'} rounded-xl pl-14 pr-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-4 transition-all`}
                      />
                    </div>
                    {errors.mobileNumber && <p className="text-xs text-red-500 mt-1 font-medium">{errors.mobileNumber}</p>}
                  </div>

                  {/* Number of Employees */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      Number of Employees *
                    </label>
                    <div className="relative">
                      <select 
                        name="employeeCount"
                        value={formData.employeeCount}
                        onChange={handleChange}
                        className={`w-full bg-slate-50 border ${errors.employeeCount ? 'border-red-500' : 'border-slate-200 focus:border-[#3c59e7] focus:bg-white'} rounded-xl px-4 py-3 text-sm text-slate-950 focus:outline-none transition-all appearance-none cursor-pointer`}
                      >
                        <option value="" disabled className="text-slate-400">Select Range</option>
                        <option value="1–10">1–10</option>
                        <option value="11–25">11–25</option>
                        <option value="26–50">26–50</option>
                        <option value="51–100">51–100</option>
                        <option value="100+">100+</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</div>
                    </div>
                    {errors.employeeCount && <p className="text-xs text-red-500 mt-1 font-medium">{errors.employeeCount}</p>}
                  </div>

                  {/* Biggest Repetitive Process */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      Biggest Repetitive Process *
                    </label>
                    <div className="relative">
                      <select 
                        name="repetitiveProcess"
                        value={formData.repetitiveProcess}
                        onChange={handleChange}
                        className={`w-full bg-slate-50 border ${errors.repetitiveProcess ? 'border-red-500' : 'border-slate-200 focus:border-[#3c59e7] focus:bg-white'} rounded-xl px-4 py-3 text-sm text-slate-950 focus:outline-none transition-all appearance-none cursor-pointer`}
                      >
                        <option value="" disabled className="text-slate-400">Select Process</option>
                        <option value="Data Entry">Data Entry</option>
                        <option value="Customer Follow-ups">Customer Follow-ups</option>
                        <option value="Service Verification">Service Verification</option>
                        <option value="Invoice Processing">Invoice Processing</option>
                        <option value="Report Generation">Report Generation</option>
                        <option value="Approval Workflow">Approval Workflow</option>
                        <option value="Document Verification">Document Verification</option>
                        <option value="Other">Other</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</div>
                    </div>
                    {errors.repetitiveProcess && <p className="text-xs text-red-500 mt-1 font-medium">{errors.repetitiveProcess}</p>}
                  </div>

                  {/* Implementation Timeline Dropdown */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500 block">
                      How soon are you looking to implement an automation solution? *
                    </label>
                    <div className="relative">
                      <select 
                        name="willingToInvest"
                        value={formData.willingToInvest}
                        onChange={handleChange}
                        className={`w-full bg-slate-50 border ${errors.willingToInvest ? 'border-red-500' : 'border-slate-200 focus:border-[#3c59e7] focus:bg-white'} rounded-xl px-4 py-3 text-sm text-slate-950 focus:outline-none transition-all appearance-none cursor-pointer`}
                      >
                        <option value="" disabled className="text-slate-400">Select Option</option>
                        <option value="Immediately">Immediately</option>
                        <option value="Within 1 Month">Within 1 Month</option>
                        <option value="Within 3 Months">Within 3 Months</option>
                        <option value="Just Exploring">Just Exploring</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400 text-[10px]">▼</div>
                    </div>
                    {errors.willingToInvest && <p className="text-xs text-red-500 mt-1 font-medium">{errors.willingToInvest}</p>}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group w-full bg-[#3c59e7] hover:bg-[#2d48d6] text-white font-bold tracking-wider uppercase text-xs py-4 rounded-full transition-all duration-300 transform hover:scale-[1.01] shadow-lg shadow-indigo-500/10 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 active:scale-[0.99] mt-8 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        BOOKING CALL...
                      </>
                    ) : (
                      <>
                        BOOK A CALL <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                      </>
                    )}
                  </button>

                </form>
              </div>
            </motion.div>

          </div>
        )}

      </main>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/918122784236?text=Hi%20WorkBooster%2C%20I%20am%20interested%20in%20booking%20a%20Free%20AI%20Automation%20Audit%20for%20my%20business."
        target="_blank"
        rel="noopener noreferrer"
        className="flex fixed bottom-8 right-8 z-40 bg-emerald-600 hover:bg-emerald-500 text-white gap-2 font-bold px-5 py-4 rounded-full shadow-lg shadow-emerald-500/10 items-center transition-all duration-300 transform hover:scale-105 active:scale-95 cursor-pointer text-xs"
      >
        <MessageSquare className="w-4 h-4 fill-white text-emerald-600" /> Chat with Us
      </a>

    </div>
  );
}
