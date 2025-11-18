import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Truck,
  Phone,
  Mail,
  MapPin,
  Facebook,
  Instagram,
  Linkedin,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/cr-logo.svg";

const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Logistics", href: "/logistics" },
  { name: "Travel", href: "/travel" },
  { name: "Contact", href: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Brand Colors
  const NAVY = "#003366";
  const ORANGE = "#FF6600";

  const menuVariants = {
    hidden: { opacity: 0, x: "100%" },
    visible: { opacity: 1, x: 0, transition: { type: "tween" } },
    exit: { opacity: 0, x: "100%", transition: { type: "tween" } },
  };

  return (
    <>
      {/* ---------------------- TOP HEADER ---------------------- */}
      <div className="hidden md:block w-full bg-gray-100 border-b border-gray-200 text-sm">
        <div className="container mx-auto px-6 md:px-12 lg:px-24 py-2 flex justify-between items-center">
          {/* LEFT: Contact Details */}
          <div className="flex items-center space-x-6 text-gray-700">
            <span className="flex items-center space-x-1">
              <Phone size={14} /> <span>+91 7008165856</span>
            </span>
            <span className="flex items-center space-x-1">
              <Mail size={14} /> <span>info@chayaroadlines.com</span>
            </span>
            <span className="flex items-center space-x-1">
              <MapPin size={14} /> <span>Bhubaneswar, Odisha</span>
            </span>
          </div>

          {/* RIGHT: Social Icons */}
          <div className="flex items-center space-x-3 text-gray-700">
            <a href="#" className="hover:text-blue-600">
              <Facebook size={16} />
            </a>
            <a href="#" className="hover:text-pink-600">
              <Instagram size={16} />
            </a>
            <a href="#" className="hover:text-blue-700">
              <Linkedin size={16} />
            </a>
            <a href="#" className="hover:text-green-600">
              <MessageCircle size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* ---------------------- NAVBAR ---------------------- */}
      <nav className="sticky top-0 z-50 bg-white shadow-md">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <Link
              to="/"
              className="flex items-center space-x-2 text-2xl font-bold tracking-wide"
              style={{ color: NAVY }}
            >
              <motion.div
                initial={{ rotate: -10, y: -5 }}
                animate={{ rotate: 0, y: 0 }}
                transition={{ type: "spring", stiffness: 100 }}
              >
                <img
                  src= {logo}
                  alt="Chaya Roadlines Logo"
                  className="w-40 h-20 object-contain"
                />
              </motion.div>

              {/* <span>CHAYA ROADLINES</span> */}
            </Link>

            {/* Desktop Nav */}
            <div className="hidden md:flex space-x-8">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className="text-gray-700 hover:text-orange-500 transition duration-150 font-medium relative group"
                >
                  {item.name}
                  <span
                    style={{ backgroundColor: ORANGE }}
                    className="absolute bottom-0 left-0 w-full h-0.5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  ></span>
                </Link>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:block">
              <Link
                to="/booking"
                className="px-6 py-2 rounded-full text-white font-semibold transition duration-300 shadow-md hover:shadow-lg"
                style={{ backgroundColor: ORANGE }}
              >
                Book a Service
              </Link>
            </div>

            {/* Mobile Button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{ color: NAVY }}
              >
                {isOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              className="md:hidden absolute top-20 right-0 w-full bg-white shadow-xl border-t border-gray-100"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsOpen(false)}
                    className="block px-3 py-2 rounded-md text-base font-medium text-gray-800 hover:bg-gray-50"
                  >
                    {item.name}
                  </Link>
                ))}

                {/* Mobile CTA */}
                <Link
                  to="/quote"
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center px-3 py-2 mt-4 rounded-md text-base font-semibold text-white transition duration-300"
                  style={{ backgroundColor: ORANGE }}
                >
                  Book a Service
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
