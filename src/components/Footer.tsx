import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-section-light border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-logo rounded-lg flex items-center justify-center shadow-glow">
                <span className="text-primary-foreground font-bold text-lg">W</span>
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-gradient-blue via-gradient-pink to-gradient-slate bg-clip-text text-transparent">WorkBooster AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Automating businesses with intelligent AI solutions.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text text-transparent">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm text-muted-foreground hover:gradient-icon transition-all duration-300 hover:translate-x-1 inline-block relative group">
                  <span className="relative">
                    Home
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-blue to-gradient-pink transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-sm text-muted-foreground hover:gradient-icon transition-all duration-300 hover:translate-x-1 inline-block relative group">
                  <span className="relative">
                    Services
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-blue to-gradient-pink transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:gradient-icon transition-all duration-300 hover:translate-x-1 inline-block relative group">
                  <span className="relative">
                    About
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-blue to-gradient-pink transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-sm text-muted-foreground hover:gradient-icon transition-all duration-300 hover:translate-x-1 inline-block relative group">
                  <span className="relative">
                    Projects
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-blue to-gradient-pink transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-gradient-pink to-gradient-slate bg-clip-text text-transparent">Services</h3>
            <ul className="space-y-2">
              <li className="text-sm text-muted-foreground hover:gradient-icon transition-all duration-300 hover:translate-x-1 cursor-default">• AI Chatbots</li>
              <li className="text-sm text-muted-foreground hover:gradient-icon transition-all duration-300 hover:translate-x-1 cursor-default">• Workflow Automation</li>
              <li className="text-sm text-muted-foreground hover:gradient-icon transition-all duration-300 hover:translate-x-1 cursor-default">• API Integration</li>
              <li className="text-sm text-muted-foreground hover:gradient-icon transition-all duration-300 hover:translate-x-1 cursor-default">• Custom AI Models</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-gradient-slate to-gradient-blue bg-clip-text text-transparent">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-muted-foreground hover:translate-x-1 transition-all duration-300 group">
                <Mail size={16} className="mt-0.5 text-transparent bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text" />
                <span className="group-hover:gradient-icon">hello@workbooster.ai</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground hover:translate-x-1 transition-all duration-300 group">
                <Phone size={16} className="mt-0.5 text-transparent bg-gradient-to-r from-gradient-pink to-gradient-slate bg-clip-text" />
                <span className="group-hover:gradient-icon">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground hover:translate-x-1 transition-all duration-300 group">
                <MapPin size={16} className="mt-0.5 text-transparent bg-gradient-to-r from-gradient-slate to-gradient-blue bg-clip-text" />
                <span className="group-hover:gradient-icon">San Francisco, CA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {currentYear} WorkBooster AI Solutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
