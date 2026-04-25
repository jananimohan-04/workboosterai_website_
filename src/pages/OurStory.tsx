import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Card, CardContent } from "@/components/ui/card";
import { Lightbulb, Target, Users, TrendingUp, Award, Heart, ExternalLink } from "lucide-react";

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
            date: "August 2025",
            title: "WorkBooster AI Founded",
            description: "Business Work, Rebuilt with Human + AI. Thoughtfully designed AI products that support people, simplify operations, and make everyday business work better.",
            link: null,
            linkLabel: null,
        },
        {
            date: "October 2025",
            title: "BoostentryAI – KSS Roadways",
            description: "BoostEntryAI was implemented at KSS Roadways to intelligently extract data from image and PDF invoices & PODs, automate validation and ERP updates, and significantly streamline billing operations.",
            link: "https://boostentryai.com/",
            linkLabel: "boostentryai.com",
        },
        {
            date: "January 2026",
            title: "Container Tracking System – 4S Logistics",
            description: "Automated container movement tracking and operational visibility platform for logistics workflow optimization.",
            link: "https://trackcontainer.in",
            linkLabel: "trackcontainer.in",
        },
        {
            date: "February 2026",
            title: "CustomsFlowAI – 4S Logistics",
            description: "AI-powered customs clearance and workflow automation platform connecting brokers, operations teams, and customers in one intelligent system.",
            link: "https://customsflow.workboosterai.com",
            linkLabel: "customsflow.workboosterai.com",
        },
    ];

    return (
        <div className="min-h-screen pt-16">
            {/* Hero Section */}
            <section className="gradient-hero py-10 md:py-14 relative overflow-hidden">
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

            {/* About the Founder */}
            <section className="pt-10 pb-6 md:pt-14 md:pb-8 bg-gradient-to-b from-background to-muted/20">
                <div className="container mx-auto px-4">
                    <AnimatedSection className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">About the Founder</h2>
                    </AnimatedSection>

                    <div className="max-w-4xl mx-auto">
                        <AnimatedSection delay={0.1}>
                            <Card className="border-2 hover:shadow-2xl transition-all duration-300 hover:border-blue-500/30">
                                <CardContent className="p-8 md:p-12 space-y-6">
                                    {/* Founder Photo */}
                                    <div className="flex items-center gap-5 mb-4">
                                        <div className="w-36 h-36 rounded-full p-0.5 bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shrink-0">
                                            <img
                                                src="/founder-senthil.jpg"
                                                alt="Senthil Pitchai – Founder & CEO"
                                                className="w-full h-full rounded-full object-cover object-top"
                                            />
                                        </div>
                                        <div>
                                            <h3 className="text-2xl font-bold">Senthil Pitchai</h3>
                                            <p className="text-muted-foreground font-medium">Founder & CEO</p>
                                        </div>
                                    </div>

                                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                                        WorkBooster AI was founded by <span className="font-semibold text-foreground">Senthil Pitchai</span>, an Enterprise Solution Architect with over <span className="font-semibold text-foreground">20 years of experience</span> building large-scale enterprise systems.
                                    </p>

                                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                                        After years of designing high-performance architectures for enterprises, Senthil noticed something surprising — while technology was advancing rapidly, many business operations were still manual, repetitive, and inefficient.
                                    </p>

                                    {/* Quote Block */}
                                    <div className="relative pl-6 border-l-4 border-gradient-to-b from-blue-500 to-purple-500 border-blue-500 my-4">
                                        <p className="text-lg md:text-xl font-semibold italic text-foreground leading-relaxed">
                                            "AI is not the future. It is the next necessary shift in how businesses operate."
                                        </p>
                                    </div>

                                    <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
                                        In <span className="font-semibold text-foreground">August 2025</span>, he transformed that belief into action and founded WorkBooster AI — with a mission to automate real-world business workflows using enterprise-grade architecture and intelligent systems.
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* Journey Timeline */}
            <section className="pt-6 pb-10 md:pt-8 md:pb-14 bg-gradient-to-b from-muted/20 to-background">
                <div className="container mx-auto px-4">
                    <AnimatedSection className="text-center mb-14">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Journey</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Key milestones that have shaped WorkBooster AI
                        </p>
                    </AnimatedSection>

                    <div className="max-w-4xl mx-auto space-y-0">
                        {milestones.map((milestone, index) => (
                            <AnimatedSection key={milestone.date} delay={index * 0.12}>
                                <motion.div
                                    whileHover={{ x: 8 }}
                                    transition={{ duration: 0.3 }}
                                    className="relative pl-10 md:pl-14 border-l-4 border-primary/30"
                                >
                                    {/* Timeline dot */}
                                    <div className="absolute -left-3.5 top-1 w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 shadow-lg flex items-center justify-center">
                                        <div className="w-3 h-3 rounded-full bg-white"></div>
                                    </div>

                                    <div className="pb-12">
                                        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary font-bold text-sm mb-3">
                                            {milestone.date}
                                        </span>
                                        <h3 className="text-xl font-bold mb-2">{milestone.title}</h3>
                                        <p className="text-muted-foreground leading-relaxed mb-3">{milestone.description}</p>
                                        {milestone.link && (
                                            <a
                                                href={milestone.link}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-500 hover:text-blue-400 transition-colors"
                                            >
                                                <ExternalLink className="w-4 h-4" />
                                                {milestone.linkLabel}
                                            </a>
                                        )}
                                        {!milestone.link && milestone.linkLabel && (
                                            <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground/60 italic">
                                                <ExternalLink className="w-4 h-4" />
                                                {milestone.linkLabel} — coming soon
                                            </span>
                                        )}
                                    </div>
                                </motion.div>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Photo Section */}
            <section className="py-10 md:py-14">
                <div className="container mx-auto px-4">
                    <AnimatedSection className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Meet the Team</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            The passionate people behind WorkBooster AI
                        </p>
                    </AnimatedSection>

                    <AnimatedSection delay={0.1}>
                        <motion.div
                            whileHover={{ scale: 1.01 }}
                            transition={{ duration: 0.4 }}
                            className="max-w-4xl mx-auto rounded-2xl overflow-hidden shadow-2xl ring-1 ring-primary/10"
                        >
                            <img
                                src="/team-photo.jpg"
                                alt="WorkBooster AI Team"
                                className="w-full h-auto object-cover"
                            />
                        </motion.div>
                        <p className="text-center text-sm text-muted-foreground mt-4 italic">
                            The WorkBooster AI team at our office
                        </p>
                    </AnimatedSection>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-10 md:py-14 bg-gradient-to-b from-muted/10 to-background">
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

            {/* Mission & Vision */}
            <section className="py-10 md:py-14">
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
                                        To become the leading enterprise AI automation partner, transforming how businesses operate
                                        worldwide through innovative, reliable, and result-driven AI solutions that deliver
                                        measurable ROI from day one.
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-10 md:py-14 gradient-cta">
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
