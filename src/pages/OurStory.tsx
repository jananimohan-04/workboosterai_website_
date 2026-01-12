import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Target, Users, TrendingUp, Award, Heart } from "lucide-react";

const OurStory = () => {
    const values = [
        {
            icon: Lightbulb,
            title: "Innovation First",
            description: "We believe in pushing boundaries and creating cutting-edge AI solutions that transform businesses.",
            gradient: "from-yellow-500 to-orange-500"
        },
        {
            icon: Target,
            title: "Customer Success",
            description: "Your success is our success. We're committed to delivering measurable ROI from day one.",
            gradient: "from-blue-500 to-cyan-500"
        },
        {
            icon: Users,
            title: "Partnership Approach",
            description: "We don't just build solutions—we partner with you to understand your unique challenges.",
            gradient: "from-purple-500 to-pink-500"
        },
        {
            icon: TrendingUp,
            title: "Continuous Improvement",
            description: "Technology evolves, and so do we. We're always learning and improving our solutions.",
            gradient: "from-green-500 to-emerald-500"
        },
        {
            icon: Award,
            title: "Quality & Accuracy",
            description: "We maintain the highest standards in everything we deliver—no compromises.",
            gradient: "from-red-500 to-rose-500"
        },
        {
            icon: Heart,
            title: "Passion for Impact",
            description: "We're driven by the positive impact our solutions have on businesses and their teams.",
            gradient: "from-indigo-500 to-violet-500"
        }
    ];

    const milestones = [
        {
            year: "2020",
            title: "The Beginning",
            description: "Founded with a vision to automate manual business processes using AI"
        },
        {
            year: "2021",
            title: "First Major Client",
            description: "Successfully automated 1,000+ invoices daily for a logistics company"
        },
        {
            year: "2022",
            title: "Product Launch",
            description: "Launched BoostEntryAI, our flagship data entry automation product"
        },
        {
            year: "2023",
            title: "Expansion",
            description: "Grew to serve 50+ B2B clients across multiple industries"
        },
        {
            year: "2024",
            title: "Innovation Hub",
            description: "Launched CEO Daily Snapshot AI and Ad ROI Intelligence products"
        }
    ];

    return (
        <div className="min-h-screen pt-16">
            {/* Hero Section */}
            <section className="gradient-hero py-16 md:py-24 relative overflow-hidden">
                <div className="container mx-auto px-4 relative">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center space-y-6 max-w-4xl mx-auto"
                    >
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold">
                            Our Story
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground">
                            Building the future of business automation, one AI solution at a time
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/20">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        <AnimatedSection delay={0.1}>
                            <Card className="h-full border-2 hover:shadow-xl transition-all duration-300 hover:border-blue-500/30">
                                <CardContent className="p-8 space-y-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white text-3xl shadow-lg">
                                        🎯
                                    </div>
                                    <h2 className="text-3xl font-bold">Our Mission</h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        To empower businesses with intelligent AI automation that eliminates repetitive work,
                                        reduces operational costs, and enables teams to focus on strategic, high-value activities
                                        that drive growth.
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <Card className="h-full border-2 hover:shadow-xl transition-all duration-300 hover:border-purple-500/30">
                                <CardContent className="p-8 space-y-4">
                                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl shadow-lg">
                                        🚀
                                    </div>
                                    <h2 className="text-3xl font-bold">Our Vision</h2>
                                    <p className="text-muted-foreground leading-relaxed">
                                        To become the leading B2B automation partner, transforming how businesses operate
                                        worldwide through innovative, reliable, and result-driven AI solutions that deliver
                                        measurable ROI from day one.
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* The Story */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <AnimatedSection className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">How We Got Started</h2>
                        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                            Our journey began with a simple observation: businesses were wasting countless hours on repetitive manual tasks
                        </p>
                    </AnimatedSection>

                    <div className="max-w-4xl mx-auto space-y-8">
                        <AnimatedSection delay={0.1}>
                            <Card className="border-2 hover:shadow-xl transition-all duration-300">
                                <CardContent className="p-8 space-y-4">
                                    <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                        The Problem We Saw
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        We noticed that businesses across industries were spending enormous amounts of time and money
                                        on manual data entry, report generation, and repetitive administrative tasks. Teams were stuck
                                        doing mundane work instead of focusing on strategy and growth.
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <Card className="border-2 hover:shadow-xl transition-all duration-300">
                                <CardContent className="p-8 space-y-4">
                                    <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                                        The Solution We Built
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        We developed AI-powered automation tools that could understand, learn, and execute these
                                        repetitive tasks with high accuracy. Our first product, BoostEntryAI, transformed how
                                        businesses handle data entry—saving thousands of hours and significantly reducing errors.
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Card className="border-2 hover:shadow-xl transition-all duration-300">
                                <CardContent className="p-8 space-y-4">
                                    <h3 className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
                                        The Impact We Create
                                    </h3>
                                    <p className="text-muted-foreground leading-relaxed">
                                        Today, we're proud to serve businesses across multiple industries—from logistics to healthcare,
                                        manufacturing to professional services. Our solutions have saved millions of man-hours, reduced
                                        operational costs by up to 80%, and helped teams redirect their energy toward innovation and growth.
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Journey Timeline */}
            <section className="py-16 md:py-24 bg-gradient-to-b from-muted/20 to-background">
                <div className="container mx-auto px-4">
                    <AnimatedSection className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Key milestones that shaped WorkBooster AI
                        </p>
                    </AnimatedSection>

                    <div className="max-w-4xl mx-auto space-y-8">
                        {milestones.map((milestone, index) => (
                            <AnimatedSection key={milestone.year} delay={index * 0.1}>
                                <motion.div
                                    whileHover={{ x: 8 }}
                                    transition={{ duration: 0.3 }}
                                    className="relative pl-8 md:pl-12 border-l-4 border-primary/30"
                                >
                                    <div className="absolute -left-3 top-0 w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg"></div>
                                    <div className="pb-8">
                                        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm mb-2">
                                            {milestone.year}
                                        </span>
                                        <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                                        <p className="text-muted-foreground">{milestone.description}</p>
                                    </div>
                                </motion.div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-16 md:py-24">
                <div className="container mx-auto px-4">
                    <AnimatedSection className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            The principles that guide everything we do
                        </p>
                    </AnimatedSection>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {values.map((value, index) => {
                            const IconComponent = value.icon;
                            return (
                                <AnimatedSection key={value.title} delay={index * 0.08}>
                                    <motion.div
                                        whileHover={{ y: -8 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <Card className="h-full hover:shadow-xl transition-all duration-300 border-2 hover:border-primary/20">
                                            <CardContent className="p-6 space-y-4">
                                                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${value.gradient} flex items-center justify-center shadow-lg`}>
                                                    <IconComponent className="w-7 h-7 text-white" />
                                                </div>
                                                <h3 className="text-xl font-bold">{value.title}</h3>
                                                <p className="text-sm text-muted-foreground leading-relaxed">
                                                    {value.description}
                                                </p>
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
            <section className="py-16 md:py-24 gradient-cta">
                <div className="container mx-auto px-4">
                    <AnimatedSection className="text-center space-y-6 max-w-3xl mx-auto">
                        <h2 className="text-3xl md:text-4xl font-bold">Ready to Transform Your Business?</h2>
                        <p className="text-lg text-muted-foreground">
                            Join the businesses that trust WorkBooster AI to automate their operations and drive growth
                        </p>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <a
                                href="/contact"
                                className="inline-block px-8 py-4 bg-white text-primary font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                            >
                                Get Started Today
                            </a>
                        </motion.div>
                    </AnimatedSection>
                </div>
            </section>
        </div>
    );
};

export default OurStory;
