import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

// --- COLOR PALETTE (Consistent with previous sections) ---
const NAVY_HEX = "#0F172A"; // Deep Midnight Blue
const ORANGE_HEX = "#FF6600"; // Dynamic Orange Accent

// Placeholder image for the map area
const MAP_PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1596790209641-789f21f1d1f0?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; // Stylized abstract map/city background

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus("Sending...");

    // --- Simulation of form submission ---
    setTimeout(() => {
      console.log("Form Submitted:", formData);
      setStatus("Thank you! Your message has been sent.");
      // setFormData({ name: '', email: '', service: '', message: '' }); // Uncomment to clear form
    }, 2000);
    // --- End Simulation ---
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section id="contact" className={`py-18 bg-slate-50`}>
      {" "}
      {/* Using bg-slate-50 for slight contrast */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* Section Header */}
        <div className="max-w-4xl mx-auto text-center mb-20">
          <p
            className={`text-md font-semibold uppercase tracking-[0.2em] mb-3 inline-block px-3 py-1 rounded-full bg-orange-100`}
            style={{ color: ORANGE_HEX }}
          >
            Get in Touch
          </p>
          <h2
            className={`text-4xl md:text-5xl font-extrabold leading-tight`}
            style={{ color: NAVY_HEX }}
          >
            How Can We Help You Move?
          </h2>
          <p className="mt-4 text-xl text-gray-700">
            Contact us for quotes, booking inquiries, or general support. Our
            team is ready to assist.
          </p>
        </div>

        {/* Content Grid: Form (Left) and Details/Map (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-6xl mx-auto">
          {/* Left Column: Contact Form */}
          <motion.div
            className="p-8 md:p-10 bg-white rounded-2xl shadow-2xl" // Enhanced shadow
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
          >
            <h3
              className={`text-3xl font-bold mb-8`}
              style={{ color: NAVY_HEX }}
            >
              Send Us a Message
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Inputs */}
              <input
                type="text"
                name="name"
                placeholder="Your Full Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-4 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:border-transparent transition duration-200"
                style={{
                  focusRingColor: ORANGE_HEX,
                  focusBorderColor: ORANGE_HEX,
                }} // Custom focus styles
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email Address"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-4 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:border-transparent transition duration-200"
                style={{ focusRingColor: ORANGE_HEX }}
              />

              {/* Service Type Dropdown */}
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                required
                className="w-full p-4 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:border-transparent transition duration-200 text-gray-600"
                style={{ focusRingColor: ORANGE_HEX }}
              >
                <option value="" disabled>
                  Select Service Type
                </option>
                <option value="Logistics Quote">
                  Logistics Quote (FTL/LTL)
                </option>
                <option value="Travel Booking">
                  Travel Booking (Bus/Rental)
                </option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Tracking Help">Shipment Tracking Help</option>
              </select>

              {/* Message */}
              <textarea
                name="message"
                placeholder="Tell us about your requirements..."
                value={formData.message}
                onChange={handleChange}
                rows="5"
                required
                className="w-full p-4 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-opacity-50 focus:border-transparent transition duration-200"
                style={{ focusRingColor: ORANGE_HEX }}
              ></textarea>

              {/* Submit Button */}
              <button
                type="submit"
                className={`w-full flex items-center justify-center px-6 py-4 font-bold text-xl text-white rounded-lg shadow-xl shadow-orange-500/40 transition duration-300 hover:scale-[1.01]`}
                style={{ backgroundColor: ORANGE_HEX }}
                disabled={status === "Sending..."}
              >
                <Send className="w-5 h-5 mr-3" />
                {status === "Sending..." ? "Sending..." : "Submit Inquiry"}
              </button>
            </form>

            {status && status !== "Sending..." && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`mt-6 text-center text-md font-bold`}
                style={{ color: NAVY_HEX }}
              >
                {status}
              </motion.p>
            )}
          </motion.div>

          {/* Right Column: Contact Details & Map */}
          <motion.div
            className="flex flex-col space-y-8"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={cardVariants}
          >
            {/* Contact Information */}
            <div
              className="p-8 rounded-2xl text-white shadow-2xl"
              style={{ backgroundColor: NAVY_HEX }} // Navy background for contact details
            >
              <h3 className="text-3xl font-bold mb-8">Contact Information</h3>
              <div className="space-y-6">
                {/* Phone */}
                <div className="flex items-center space-x-4">
                  <div
                    className="p-3 rounded-full"
                    style={{ backgroundColor: ORANGE_HEX }}
                  >
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-light text-gray-300">
                      Call Us 24/7
                    </p>
                    <a
                      href="tel:+919876543210"
                      className="text-xl font-semibold hover:text-orange-400 transition duration-150"
                    >
                      +91 7008165856
                    </a>
                  </div>
                </div>
                {/* Email */}
                <div className="flex items-center space-x-4">
                  <div
                    className="p-3 rounded-full"
                    style={{ backgroundColor: ORANGE_HEX }}
                  >
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-light text-gray-300">Email Us</p>
                    <a
                      href="mailto:support@chayaroadlines.com"
                      className="text-xl font-semibold hover:text-orange-400 transition duration-150"
                    >
                      support@chayaroadlines.com
                    </a>
                  </div>
                </div>
                {/* Address */}
                <div className="flex items-start space-x-4 pt-4">
                  <div
                    className="p-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: ORANGE_HEX }}
                  >
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-sm font-light text-gray-300">
                      Our Headquarters
                    </p>
                    <p className="text-xl font-semibold leading-relaxed">
                      Bhubaneswar, Odisha
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div
              className="h-64 rounded-2xl overflow-hidden shadow-2xl border-4"
              style={{ borderColor: NAVY_HEX }}
            >
              <iframe
                title="Bhubaneswar Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14874.657908889528!2d85.8046986!3d20.2960589!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a1909c51b7289d1%3A0x4a19a6cc9c21e5e5!2sBhubaneswar%2C%20Odisha!5e0!3m2!1sen!2sin!4v1707049770000!5m2!1sen!2sin"
                className="w-full h-full border-0"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
