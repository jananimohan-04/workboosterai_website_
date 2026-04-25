import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-section-light border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center">
                <img src={logo} alt="WorkBooster AI" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-lg bg-gradient-to-r from-gradient-blue via-gradient-pink to-gradient-slate bg-clip-text text-transparent">WorkBooster AI</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Automating businesses with intelligent AI solutions.
            </p>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text text-transparent">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block relative group">
                  <span className="relative">
                    About Us
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-blue to-gradient-pink transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/our-story" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block relative group">
                  <span className="relative">
                    Our Story
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-blue to-gradient-pink transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/careers" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block relative group">
                  <span className="relative">
                    Careers
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-blue to-gradient-pink transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block relative group">
                  <span className="relative">
                    Contact
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-gradient-blue to-gradient-pink transition-all duration-300 group-hover:w-full"></span>
                  </span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-gradient-pink to-gradient-slate bg-clip-text text-transparent">Products</h3>
            <ul className="space-y-2">
              <li>
                <a href="https://customsflow.workboosterai.com/welcome" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">• CustomsFlow</a>
              </li>
              <li>
                <a href="https://trackcontainer.in/" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">• TrackContainer</a>
              </li>
              <li>
                <a href="https://boostentryai.com/" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">• BoostEntry</a>
              </li>
              <li>
                <a href="https://workmate.workboosterai.com" target="_blank" rel="noopener noreferrer" className="text-sm text-muted-foreground hover:text-primary transition-all duration-300 hover:translate-x-1 inline-block">• WorkMate</a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold mb-4 bg-gradient-to-r from-gradient-slate to-gradient-blue bg-clip-text text-transparent">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2 text-sm text-muted-foreground hover:translate-x-1 transition-all duration-300 group">
                <Mail size={16} className="mt-0.5 text-transparent bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text" />
                <span className="group-hover:gradient-icon">For Sales: sales@workboosterai.com</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground hover:translate-x-1 transition-all duration-300 group">
                <Mail size={16} className="mt-0.5 text-transparent bg-gradient-to-r from-gradient-blue to-gradient-pink bg-clip-text" />
                <span className="group-hover:gradient-icon">For Careers: joinus@workboosterai.com</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground hover:translate-x-1 transition-all duration-300 group">
                <Phone size={16} className="mt-0.5 text-transparent bg-gradient-to-r from-gradient-pink to-gradient-slate bg-clip-text" />
                <span className="group-hover:gradient-icon">+91 8122784236</span>
              </li>
              <li className="flex items-start space-x-2 text-sm text-muted-foreground hover:translate-x-1 transition-all duration-300 group">
                <MapPin size={16} className="mt-0.5 text-transparent bg-gradient-to-r from-gradient-slate to-gradient-blue bg-clip-text" />
                <span className="group-hover:gradient-icon"> Address: Workvilla 110/1 "Arcade centre" Mahatma gandhi road nungambakkam chennai 600034. </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            Work Booster AI™ | © P SENTHIL KUMARAN 2025 | <Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link> | <Link to="/terms-and-conditions" className="hover:text-primary transition-colors">Terms & Conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
