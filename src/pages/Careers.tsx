import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { CheckCircle2, Briefcase, Users, Sparkles, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const API_URL = "";

const Careers = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        sex: "",
        city: "",
        resume: null as File | null,
        job: "",
    });
    const { toast } = useToast();

    const jobOptions = [
        "AI Engineer",
        "Digital Marketing",
        "Sales Coordinator",
        "Executive Assistant",
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFormData((prev) => ({ ...prev, resume: e.target.files![0] }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const submitData = new FormData();
            submitData.append('name', formData.name);
            submitData.append('phone', formData.phone);
            submitData.append('sex', formData.sex);
            submitData.append('city', formData.city);
            submitData.append('job', formData.job);
            if (formData.resume) {
                submitData.append('resume', formData.resume);
            }

            const response = await fetch(`${API_URL}/api/careers/apply`, {
                method: 'POST',
                body: submitData,
            });

            const result = await response.json();

            if (response.ok && result.success) {
                // Track Lead event for Meta Pixel
                if (typeof (window as any).fbq === 'function') {
                    (window as any).fbq('track', 'Lead', {
                        content_name: 'Career Application',
                        content_category: formData.job
                    });
                }

                setIsSubmitted(true);
                toast({
                    title: "Application Submitted!",
                    description: "We'll review your application and get back to you soon.",
                });

                setTimeout(() => {
                    setIsSubmitted(false);
                    setFormData({
                        name: "",
                        phone: "",
                        sex: "",
                        city: "",
                        resume: null,
                        job: "",
                    });
                }, 4000);
            } else {
                toast({
                    title: "Submission Failed",
                    description: result.message || "Something went wrong. Please try again.",
                    variant: "destructive",
                });
            }
        } catch (error) {
            console.error('Error submitting application:', error);
            toast({
                title: "Connection Error",
                description: "Could not connect to server. Please try again later.",
                variant: "destructive",
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen pt-16">


            {/* Application Form Section */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-2xl mx-auto">
                        <AnimatedSection className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-bold mb-4">Apply Now</h2>
                            <p className="text-muted-foreground">
                                Fill out the form below and take the first step towards your new career.
                            </p>
                        </AnimatedSection>

                        <AnimatedSection delay={0.1}>
                            <Card className="border-t-4 border-t-primary shadow-xl bg-gradient-to-b from-card to-card/80">
                                <CardContent className="p-8 md:p-10">
                                    {!isSubmitted ? (
                                        <form onSubmit={handleSubmit} className="space-y-6">
                                            {/* Name */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.1 }}
                                            >
                                                <Label htmlFor="name" className="text-base">Full Name *</Label>
                                                <Input
                                                    id="name"
                                                    name="name"
                                                    placeholder="Enter your full name"
                                                    required
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    className="mt-2 h-12 focus:ring-2 focus:ring-primary text-base"
                                                />
                                            </motion.div>

                                            {/* Phone Number */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.15 }}
                                            >
                                                <Label htmlFor="phone" className="text-base">Phone Number *</Label>
                                                <Input
                                                    id="phone"
                                                    name="phone"
                                                    type="tel"
                                                    placeholder="Enter your phone number"
                                                    required
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    className="mt-2 h-12 focus:ring-2 focus:ring-primary text-base"
                                                />
                                            </motion.div>

                                            {/* Sex */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.2 }}
                                            >
                                                <Label htmlFor="sex" className="text-base">Sex *</Label>
                                                <select
                                                    id="sex"
                                                    name="sex"
                                                    required
                                                    value={formData.sex}
                                                    onChange={handleInputChange}
                                                    className="mt-2 w-full h-12 px-3 rounded-md border border-input bg-background text-base focus:outline-none focus:ring-2 focus:ring-primary"
                                                >
                                                    <option value="">Select</option>
                                                    <option value="male">Male</option>
                                                    <option value="female">Female</option>
                                                    <option value="other">Other</option>
                                                </select>
                                            </motion.div>

                                            {/* City */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.25 }}
                                            >
                                                <Label htmlFor="city" className="text-base">City *</Label>
                                                <Input
                                                    id="city"
                                                    name="city"
                                                    placeholder="Enter your city"
                                                    required
                                                    value={formData.city}
                                                    onChange={handleInputChange}
                                                    className="mt-2 h-12 focus:ring-2 focus:ring-primary text-base"
                                                />
                                            </motion.div>

                                            {/* Job Position */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3 }}
                                            >
                                                <Label htmlFor="job" className="text-base">Position Applying For *</Label>
                                                <select
                                                    id="job"
                                                    name="job"
                                                    required
                                                    value={formData.job}
                                                    onChange={handleInputChange}
                                                    className="mt-2 w-full h-12 px-3 rounded-md border border-input bg-background text-base focus:outline-none focus:ring-2 focus:ring-primary"
                                                >
                                                    <option value="">Select a position</option>
                                                    {jobOptions.map((job) => (
                                                        <option key={job} value={job}>
                                                            {job}
                                                        </option>
                                                    ))}
                                                </select>
                                            </motion.div>

                                            {/* Resume Upload */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.35 }}
                                            >
                                                <Label htmlFor="resume" className="text-base">Upload Resume *</Label>
                                                <div className="mt-2 relative">
                                                    <Input
                                                        id="resume"
                                                        name="resume"
                                                        type="file"
                                                        accept=".pdf,.doc,.docx"
                                                        required
                                                        onChange={handleFileChange}
                                                        className="h-12 pt-3 file:mr-4 file:py-1 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-primary file:text-primary-foreground hover:file:bg-primary/90 cursor-pointer"
                                                    />
                                                    <p className="text-xs text-muted-foreground mt-1">
                                                        Accepted formats: PDF, DOC, DOCX
                                                    </p>
                                                </div>
                                            </motion.div>

                                            {/* Submit Button */}
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.4 }}
                                                className="pt-4"
                                            >
                                                <Button
                                                    type="submit"
                                                    size="lg"
                                                    disabled={isSubmitting}
                                                    className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-primary to-gradient-pink hover:opacity-90 hover:scale-[1.02] transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                                                >
                                                    {isSubmitting ? (
                                                        <>
                                                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                                            Submitting...
                                                        </>
                                                    ) : (
                                                        "Submit Application"
                                                    )}
                                                </Button>
                                            </motion.div>
                                        </form>
                                    ) : (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-16 space-y-6 relative overflow-hidden"
                                        >
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                                                className="relative"
                                            >
                                                <div className="w-24 h-24 mx-auto bg-gradient-to-br from-primary/20 to-gradient-pink/20 rounded-full flex items-center justify-center">
                                                    <CheckCircle2 className="text-primary" size={56} />
                                                </div>
                                            </motion.div>
                                            <h3 className="text-3xl font-bold">Application Submitted!</h3>
                                            <p className="text-muted-foreground text-lg max-w-md mx-auto">
                                                Thank you for your interest in joining Workbooster! We'll review your application and get back to you soon.
                                            </p>
                                            {/* Confetti effect */}
                                            {[...Array(25)].map((_, i) => (
                                                <motion.div
                                                    key={i}
                                                    className="absolute w-3 h-3 rounded-full"
                                                    style={{
                                                        background: i % 3 === 0 ? 'hsl(228, 95%, 64%)' : i % 3 === 1 ? 'hsl(338, 40%, 50%)' : 'hsl(213, 33%, 48%)',
                                                        left: "50%",
                                                        top: "20%",
                                                    }}
                                                    initial={{
                                                        x: 0,
                                                        y: 0,
                                                        opacity: 1,
                                                    }}
                                                    animate={{
                                                        x: Math.random() * 300 - 150,
                                                        y: Math.random() * 300 - 150,
                                                        opacity: 0,
                                                        scale: Math.random() * 1.5,
                                                    }}
                                                    transition={{
                                                        duration: 1.5,
                                                        delay: i * 0.03,
                                                    }}
                                                />
                                            ))}
                                        </motion.div>
                                    )}
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Careers;
