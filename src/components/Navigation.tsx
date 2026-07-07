import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logo from "@/assets/logo.png";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSolutionsOpen, setIsSolutionsOpen] = useState(false);
  const [isMobileSolutionsOpen, setIsMobileSolutionsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  const solutionsItems = [
    { name: "AI Business Assessment", path: "/solutions/ai-consulting" },
    { name: "Custom AI Solutions", path: "/solutions/custom-ai-solutions" },
    { name: "Dedicated AI Engineering Teams", path: "/solutions/dedicated-ai-engineering" },
  ];

  const mainNavItems = [
    { name: "AI Platforms", path: "/platforms" },
    { name: "Industries", path: "/industries" },
    { name: "About Us", path: "/about" },
    { name: "Contact Us", path: "/contact" },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Handle click outside to close desktop dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsSolutionsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm"
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-3 group"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 flex items-center justify-center">
              <img src={logo} alt="WorkBooster AI" className="w-full h-full object-contain" />
            </div>
            <span className="font-bold text-2xl text-gray-900 tracking-tight">
              WorkBooster<span className="text-[#3c59e7]">AI</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Solutions Dropdown */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={() => setIsSolutionsOpen(true)}
              onMouseLeave={() => setIsSolutionsOpen(false)}
            >
              <button
                className={`flex items-center gap-1 text-[15px] font-semibold transition-colors duration-200 py-2 ${location.pathname.startsWith("/solutions") ? "text-[#3c59e7]" : "text-gray-700 hover:text-[#3c59e7]"
                  }`}
              >
                Solutions
                <ChevronDown size={16} className={`transition-transform duration-200 ${isSolutionsOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence>
                {isSolutionsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    transition={{ duration: 0.2 }}
                    className="absolute left-0 mt-1 w-64 bg-white border border-gray-100 rounded-lg shadow-xl py-2 z-50"
                  >
                    {solutionsItems.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setIsSolutionsOpen(false)}
                        className={`block px-4 py-2.5 text-sm font-semibold transition-colors duration-200 hover:bg-gray-50 hover:text-[#3c59e7] ${isActive(item.path) ? "text-[#3c59e7] bg-blue-50/50" : "text-gray-700"
                          }`}
                      >
                        {item.name}
                      </Link>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {mainNavItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-[15px] font-semibold transition-colors duration-200 ${isActive(item.path) ? "text-[#3c59e7]" : "text-gray-700 hover:text-[#3c59e7]"
                  }`}
              >
                {item.name}
              </Link>
            ))}

            <Button className="bg-[#e02b20] hover:bg-[#c0251b] text-white px-5 rounded-md font-bold text-xs h-10 tracking-wide transition-all shadow-md hover:shadow-lg" asChild>
              <Link to="/automation-opportunities">
                Book a Free Consultation
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="md:hidden p-2 text-gray-600"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden bg-white border-t border-gray-100"
            >
              <div className="py-4 space-y-2">
                {/* Solutions Accordion */}
                <div className="space-y-1">
                  <button
                    onClick={() => setIsMobileSolutionsOpen(!isMobileSolutionsOpen)}
                    className="flex items-center justify-between w-full py-2 px-4 rounded-lg text-left text-foreground hover:bg-gray-100 font-semibold text-gray-700"
                  >
                    Solutions
                    <ChevronDown size={18} className={`transition-transform duration-200 ${isMobileSolutionsOpen ? "rotate-180" : ""}`} />
                  </button>

                  <AnimatePresence>
                    {isMobileSolutionsOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="pl-6 space-y-1 overflow-hidden"
                      >
                        {solutionsItems.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            onClick={() => {
                              setIsOpen(false);
                              setIsMobileSolutionsOpen(false);
                            }}
                            className={`block py-2 px-4 rounded-lg text-sm font-semibold transition-all ${isActive(item.path) ? "bg-[#3c59e7]/10 text-[#3c59e7]" : "text-gray-600 hover:bg-gray-50"
                              }`}
                          >
                            {item.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {mainNavItems.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Link
                      to={item.path}
                      onClick={() => setIsOpen(false)}
                      className={`block py-2 px-4 rounded-lg font-semibold transition-all duration-300 ${isActive(item.path) ? "bg-[#3c59e7]/10 text-[#3c59e7]" : "text-gray-700 hover:bg-gray-100"
                        }`}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="pt-2 px-4"
                >
                  <Button asChild className="w-full bg-[#e02b20] hover:bg-[#c0251b] text-white rounded-md font-bold tracking-wide">
                    <Link to="/automation-opportunities" onClick={() => setIsOpen(false)}>
                      Book a Free Consultation
                    </Link>
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navigation;
