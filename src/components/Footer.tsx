import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Linkedin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-section-light border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Quick Links */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-[#3c59e7] to-[#6b7cef] bg-clip-text text-transparent">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/solutions/ai-consulting" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  Solutions
                </Link>
              </li>
              <li>
                <Link to="/platforms" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  AI Platforms
                </Link>
              </li>
              <li>
                <Link to="/industries" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  Industries
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Services (Solutions) */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-[#3c59e7] to-[#6b7cef] bg-clip-text text-transparent">Services</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/solutions/ai-consulting" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  • AI Business Assessment
                </Link>
              </li>
              <li>
                <Link to="/solutions/custom-ai-solutions" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  • Custom AI Solutions
                </Link>
              </li>
              <li>
                <Link to="/solutions/dedicated-ai-engineering" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  • Dedicated AI Engineering Teams
                </Link>
              </li>
            </ul>
          </div>

          {/* Platforms */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-[#3c59e7] to-[#6b7cef] bg-clip-text text-transparent">AI Platforms</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://beta.customsflowai.in" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  • CustomsFlow AI
                </a>
              </li>
              <li>
                <a href="https://boostentryai.com/" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  • BoostEntry AI
                </a>
              </li>
              <li>
                <a href="https://trackcontainer.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">
                  • TrackContainer
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-[#3c59e7] to-[#6b7cef] bg-clip-text text-transparent">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-muted-foreground group">
                <Mail size={16} className="mt-0.5 text-primary" />
                <span>sales@workboosterai.com</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground group">
                <Phone size={16} className="mt-0.5 text-primary" />
                <span>+91 8122784236</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground group">
                <MapPin size={16} className="mt-0.5 text-primary" />
                <span className="leading-relaxed">Workvilla 110/1 "Arcade centre" Mahatma gandhi road nungambakkam chennai 600034.</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground group">
                <Linkedin size={16} className="mt-0.5 text-primary" />
                <a href="https://www.linkedin.com/company/workboosterai" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center gap-1">
                  LinkedIn <Linkedin size={12} className="inline-block" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 rounded-lg flex items-center justify-center">
              <img src={logo} alt="WorkBooster AI" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-sm text-gray-800">WorkBooster AI</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Work Booster AI™ | © P SENTHIL KUMARAN {currentYear} | <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link> | <Link to="/terms-and-conditions" className="hover:text-primary transition-colors">Terms & Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
