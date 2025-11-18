import React from "react";
import { Link } from "react-router-dom";
import {
  Truck,
  MapPin,
  Mail,
  Phone,
  Facebook,
  Twitter,
  Linkedin,
} from "lucide-react";
import logo from "../assets/cr-logo.svg";

const Footer = () => {
  const NAVY_HEX = "#0F172A";
  const ORANGE_HEX = "#FF6600";

  const footerLinks = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", to: "/" },
        { name: "About", to: "/why-choose-us" },
        { name: "Logistic", to: "/logistics" },
        { name: "Travel", to: "/travel" },
        { name: "Contact", to: "/contact" },
      ],
    },
    {
      title: "Our Services",
      links: [
        { name: "Full Truck Load (FTL)" },
        { name: "Less-than-Truckload (LTL)" },
        { name: "Bus & Coach Travel" },
        { name: "Custom Logistics" },
      ],
    },
  ];

  return (
    <footer
      className="w-full text-white pt-16 pb-8"
      style={{ backgroundColor: NAVY_HEX }}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* TOP SECTION */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 border-b border-slate-700/50 pb-12">
          {/* BRAND + CONTACT (Spans 2 columns) */}
          <div className="col-span-2 lg:col-span-2">
            <Link
              to="/"
              className="flex items-center space-x-2 text-3xl font-extrabold mb-4"
            >
              <img
                src= {logo} // <-- replace with your actual logo path
                alt="Chaya Roadlines Logo"
                className="w-40 h-20 object-contain bg-white rounded p-1"
              />
              {/* <span className="tracking-wider">CHAYA ROADLINES</span> */}
            </Link>

            <p className="text-gray-400 mb-8 max-w-md text-base">
              Your trusted partner for seamless national logistics and reliable
              travel solutions.
            </p>

            <div className="space-y-4 text-sm">
              <div className="flex items-start">
                <MapPin
                  className="w-4 h-4 mr-3 mt-1"
                  style={{ color: ORANGE_HEX }}
                />
                <p className="text-gray-300">
                  Bhubaneswar, Odisha
                </p>
              </div>

              <div className="flex items-center">
                <Mail className="w-4 h-4 mr-3" style={{ color: ORANGE_HEX }} />
                <a
                  href="mailto:info@chayaroadlines.com"
                  className="text-gray-300 hover:text-orange-400 transition"
                >
                  info@chayaroadlines.com
                </a>
              </div>

              <div className="flex items-center">
                <Phone className="w-4 h-4 mr-3" style={{ color: ORANGE_HEX }} />
                <a
                  href="tel:+917008165856"
                  className="text-gray-300 hover:text-orange-400 transition"
                >
                  +91 7008165856
                </a>
              </div>
            </div>
          </div>

          {/* QUICK LINKS + OUR SERVICES */}
          {footerLinks.map((section, index) => (
            <div key={index} className="col-span-1">
              <h3
                className="text-xl font-bold mb-5 uppercase tracking-wider"
                style={{ color: ORANGE_HEX }}
              >
                {section.title}
              </h3>

              <ul className="space-y-4 text-base">
                {section.links.map((link, idx) => (
                  <li key={idx}>
                    {/* NON-CLICKABLE SERVICES */}
                    {section.title === "Our Services" ? (
                      <span className="text-gray-400 cursor-default">
                        {link.name}
                      </span>
                    ) : (
                      <Link
                        to={link.to}
                        className="text-gray-300 hover:text-white transition duration-200 hover:translate-x-1 inline-block"
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* SOCIAL MEDIA COLUMN (New 4th Column) */}
          <div className="col-span-1">
            <h3
              className="text-xl font-bold mb-5 uppercase tracking-wider"
              style={{ color: ORANGE_HEX }}
            >
              Follow Us
            </h3>

            <div className="flex flex-col space-y-6 mt-4">
              <a
                href="#"
                className="flex items-center space-x-3 hover:text-white transition hover:translate-x-1"
              >
                <Facebook className="w-5 h-5" style={{ color: ORANGE_HEX }} />
                <span className="text-gray-300">Facebook</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-3 hover:text-white transition hover:translate-x-1"
              >
                <Twitter className="w-5 h-5" style={{ color: ORANGE_HEX }} />
                <span className="text-gray-300">Twitter</span>
              </a>
              <a
                href="#"
                className="flex items-center space-x-3 hover:text-white transition hover:translate-x-1"
              >
                <Linkedin className="w-5 h-5" style={{ color: ORANGE_HEX }} />
                <span className="text-gray-300">LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* BOTTOM SECTION */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 text-sm text-gray-300">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Chaya Roadlines. All rights
            reserved.
          </p>

          {/* Social icons (small) */}
          <div className="flex space-x-6">
            <p className="mb-4 md:mb-0">
            Made & Maintained by <a href="https://nexprosolution.com/" className="hover:text-blue-500 transition duration-300"> Nexpro Solution</a>
          </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
