import React from "react";
import { motion } from "framer-motion";
import { Facebook, Twitter, Linkedin, Instagram, Car } from "lucide-react";

const Footer = () => {
  const sections = {
    Product: ["Features", "Pricing", "Locations", "Download App"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
  };

  const socialLinks = [
    { icon: Facebook, href: "#" },
    { icon: Twitter, href: "#" },
    { icon: Linkedin, href: "#" },
    { icon: Instagram, href: "#" },
  ];

  return (
    <footer className="py-14 relative overflow-hidden bg-gradient-to-br from-[#eef7ff] via-[#f1faff] to-[#ffffff]">
      
      {/* Soft glow effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-300/30 via-blue-300/20 to-purple-300/30 blur-[120px]"></div>

      <div className="max-w-7xl mx-auto px-6 lg:px-20 relative z-10">

        {/* Glass Container */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="backdrop-blur-xl bg-white/60 border border-white/80 shadow-lg shadow-cyan-300/20 rounded-2xl p-10"
        >

          {/* Horizontal Layout */}
          <div className="flex flex-col lg:flex-row justify-between gap-14">

            {/* Brand */}
            <div className="lg:w-1/3">
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center">
                  <Car className="text-white w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  SmartPark
                </h2>
              </div>

              <p className="text-gray-600 mb-6">
                Intelligent Parking Solutions for Smart Cities.
              </p>

              {/* Social Icons */}
              <div className="flex space-x-4">
                {socialLinks.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.a
                      key={i}
                      href={item.href}
                      whileHover={{ scale: 1.15, y: -3 }}
                      className="w-10 h-10 backdrop-blur-xl bg-white/50 border border-cyan-400/30 rounded-lg flex justify-center items-center hover:bg-cyan-100 transition"
                    >
                      <Icon className="w-5 h-5 text-gray-700" />
                    </motion.a>
                  );
                })}
              </div>
            </div>

            {/* Link Columns */}
            <div className="flex justify-between w-full lg:w-2/3 gap-10">
              {Object.entries(sections).map(([title, links], index) => (
                <div key={index} className="space-y-4">
                  <h4 className="text-gray-800 font-semibold text-lg border-b border-cyan-400/40 pb-1">
                    {title}
                  </h4>

                  <ul className="space-y-2">
                    {links.map((link, i) => (
                      <motion.li key={i} whileHover={{ x: 4 }}>
                        <a
                          href="#"
                          className="text-gray-600 hover:text-cyan-500 transition"
                        >
                          {link}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="pt-8 mt-10 border-t border-gray-300 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>©️ SmartPark 2025 · All Rights Reserved</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-cyan-500">Privacy</a>
              <a href="#" className="hover:text-cyan-500">Terms</a>
              <a href="#" className="hover:text-cyan-500">Cookies</a>
            </div>
          </div>

        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;


