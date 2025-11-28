import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import { Badge } from "@/components/ui/badge";
import chatbotImage from "@/assets/service-chatbot.jpg";
import workflowImage from "@/assets/service-workflow.jpg";
import integrationImage from "@/assets/service-integration.jpg";

const Services = () => {
  const services = [
    {
      title: "AI Chatbot Development",
      description: "Build intelligent conversational agents that understand context, handle complex queries, and provide personalized responses to your customers 24/7.",
      features: [
        "Natural language understanding",
        "Multi-channel deployment",
        "Custom training on your data",
        "Analytics and insights dashboard",
      ],
      tools: ["Python", "OpenAI", "Rasa", "Dialogflow", "FastAPI"],
      image: chatbotImage,
      imagePosition: "left",
    },
    {
      title: "Workflow Automation",
      description: "Streamline your business processes with custom automation workflows that connect your tools and eliminate repetitive manual tasks.",
      features: [
        "Custom workflow design",
        "Error handling & monitoring",
        "Schedule-based triggers",
        "Conditional logic flows",
      ],
      tools: ["n8n", "Zapier", "Make", "Python", "Node.js"],
      image: workflowImage,
      imagePosition: "right",
    },
    {
      title: "API & CRM Integrations",
      description: "Connect your business systems seamlessly. We integrate CRMs, marketing tools, payment processors, and custom APIs into unified workflows.",
      features: [
        "REST & GraphQL APIs",
        "Real-time data sync",
        "Custom middleware development",
        "Secure authentication",
      ],
      tools: ["FastAPI", "Supabase", "PostgreSQL", "Stripe API", "HubSpot"],
      image: integrationImage,
      imagePosition: "left",
    },
    {
      title: "Business Process Automation",
      description: "Identify bottlenecks and automate end-to-end processes from data entry to reporting, freeing your team to focus on strategic work.",
      features: [
        "Process analysis & mapping",
        "Document processing automation",
        "Email and notification systems",
        "Report generation",
      ],
      tools: ["Python", "n8n", "PostgreSQL", "Google Cloud", "AWS"],
      image: chatbotImage,
      imagePosition: "right",
    },
    {
      title: "Social Media Automation Systems",
      description: "Automate content scheduling, posting, engagement tracking, and analytics across all your social media platforms.",
      features: [
        "Multi-platform posting",
        "Content calendar management",
        "Engagement analytics",
        "Automated responses",
      ],
      tools: ["Buffer API", "Hootsuite", "Python", "Meta API", "Twitter API"],
      image: workflowImage,
      imagePosition: "left",
    },
    {
      title: "Custom AI Model Deployment",
      description: "Train and deploy custom machine learning models tailored to your specific business needs, from predictive analytics to computer vision.",
      features: [
        "Model training & optimization",
        "Cloud deployment",
        "API endpoints for integration",
        "Continuous learning systems",
      ],
      tools: ["TensorFlow", "PyTorch", "Hugging Face", "AWS SageMaker", "FastAPI"],
      image: integrationImage,
      imagePosition: "right",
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
            <h1 className="text-4xl md:text-5xl font-bold relative inline-block">
              Our Services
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
              AI-powered automation tailored to your business needs
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Service Blocks */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <AnimatedSection key={service.title} delay={index * 0.1}>
                <div
                  className={`grid md:grid-cols-2 gap-8 items-center ${
                    service.imagePosition === "right" ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Image */}
                  <motion.div
                    initial={{ opacity: 0, x: service.imagePosition === "left" ? -30 : 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className={`${service.imagePosition === "right" ? "md:order-2" : ""}`}
                  >
                    <img
                      src={service.image}
                      alt={service.title}
                      className="rounded-2xl shadow-card w-full"
                    />
                  </motion.div>

                  {/* Content */}
                  <motion.div
                    initial={{ opacity: 0, x: service.imagePosition === "left" ? 30 : -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="space-y-6"
                  >
                    <h2 className="text-3xl font-bold">{service.title}</h2>
                    <p className="text-muted-foreground">{service.description}</p>

                    <div>
                      <h3 className="font-semibold mb-3">Key Features</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-start">
                            <span className="text-primary mr-2">✓</span>
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                     <div>
                      <h3 className="font-semibold mb-3">Tools Used</h3>
                      <div className="flex flex-wrap gap-2">
                        {service.tools.map((tool) => (
                          <motion.div
                            key={tool}
                            whileHover={{ scale: 1.1, y: -2 }}
                            transition={{ duration: 0.2 }}
                          >
                            <Badge 
                              variant="secondary"
                              className="hover:gradient-logo hover:text-primary-foreground hover:shadow-glow transition-all duration-300 cursor-default"
                            >
                              {tool}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 gradient-cta">
        <div className="container mx-auto px-4">
          <AnimatedSection className="text-center space-y-6 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold">
              Want to Automate Your Business Processes?
            </h2>
            <p className="text-lg text-muted-foreground">
              Schedule a free consultation to discuss how our automation solutions can transform your operations.
            </p>
            <Button size="lg" asChild>
              <Link to="/contact">Book a Free Demo</Link>
            </Button>
          </AnimatedSection>
        </div>
      </section>
    </div>
  );
};

export default Services;
