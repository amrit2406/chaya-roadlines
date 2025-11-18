import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock } from 'lucide-react';

// --- Replicating Brand Colors ---
const NAVY = '#003366'; // Primary
const ORANGE = '#FF6600'; // Accent
const BG_LIGHT_GREY = '#F7F8FC'; // Light background

// Framer Motion variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
};

// ----------------------------------------------------------------------
// 1. CONTACT PAGE HERO BANNER
// ----------------------------------------------------------------------
const ContactHero = () => (
    <div className="relative py-24 md:py-32 text-center" style={{ backgroundColor: NAVY, color: 'white' }}>
        <motion.div
            className="container mx-auto px-6 md:px-12 lg:px-24"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.p
                className="text-lg font-medium tracking-widest uppercase mb-4" 
                style={{ color: ORANGE }}
                variants={itemVariants}
            >
                Reach Out to Our Team
            </motion.p>
            <motion.h1
                className="text-5xl sm:text-6xl font-extrabold leading-tight max-w-4xl mx-auto mb-3"
                variants={itemVariants}
            >
                We're Ready to Assist You.
            </motion.h1>
        </motion.div>
    </div>
);

// ----------------------------------------------------------------------
// 2. CONTACT FORM AND INFO SECTION (Two-Column Layout)
// ----------------------------------------------------------------------
const ContactFormAndInfo = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: '',
  });
  
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');
    // Simulated submission delay
    setTimeout(() => {
        setStatus('Thank you! Your message has been sent successfully.');
        setFormData({ name: '', email: '', service: '', message: '' });
    }, 2000); 
  };
    
  return (
    <section className="py-18" style={{ backgroundColor: BG_LIGHT_GREY }}>
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-7xl mx-auto">
                
                {/* Left/Middle Column: Contact Form (Spans 2/3) */}
                <motion.div 
                    className="lg:col-span-2 p-8 bg-white rounded-xl shadow-2xl"
                    initial="hidden"
                    whileInView="visible"
                    variants={itemVariants}
                    viewport={{ once: true }}
                >
                    <h2 className="text-3xl font-bold mb-6" style={{ color: NAVY }}>Send a Detailed Inquiry</h2>
                    
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <input type="text" name="name" placeholder="Your Full Name" value={formData.name} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600" />
                            <input type="email" name="email" placeholder="Your Email Address" value={formData.email} onChange={handleChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600" />
                        </div>
                        
                        <select
                            name="service"
                            value={formData.service}
                            onChange={handleChange}
                            required
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 text-gray-700"
                        >
                            <option value="" disabled>What service are you inquiring about?</option>
                            <option value="Logistics Quote">Logistics Quote (FTL/LTL)</option>
                            <option value="Travel Booking">Travel Booking (Bus/Rental)</option>
                            <option value="Partnership">Partnership Opportunities</option>
                            <option value="General Inquiry">General Inquiry</option>
                        </select>

                        <textarea name="message" placeholder="Please describe your requirements or question..." value={formData.message} onChange={handleChange} rows="6" required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600"></textarea>

                        <button 
                            type="submit"
                            className={`w-full flex items-center justify-center px-6 py-3 font-bold text-lg text-white rounded-lg shadow-lg transition duration-300 hover:shadow-xl hover:opacity-90`}
                            style={{ backgroundColor: ORANGE }}
                            disabled={status === 'Sending...'}
                        >
                            <Send className="w-5 h-5 mr-2" />
                            {status === 'Sending...' ? 'Submitting...' : 'Submit Message'}
                        </button>
                    </form>
                    
                    {status && status !== 'Sending...' && (
                         <motion.p 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className={`mt-4 text-center text-sm font-medium ${NAVY}`}
                         >
                            {status}
                         </motion.p>
                    )}
                </motion.div>

                {/* Right Column: Key Contacts (Spans 1/3) */}
                <motion.div 
                    className="p-8 rounded-xl shadow-2xl space-y-8 h-full"
                    style={{ backgroundColor: NAVY, color: 'white' }}
                    initial="hidden"
                    whileInView="visible"
                    variants={itemVariants}
                    viewport={{ once: true }}
                >
                    <h3 className="text-2xl font-bold mb-4">Direct Contact</h3>
                    
                    <div className="space-y-6">
                        {/* Phone */}
                        <div className="flex items-center space-x-4">
                            <Phone className="w-6 h-6 flex-shrink-0" style={{ color: ORANGE }} />
                            <div>
                                <p className="text-sm font-light uppercase">Customer Care (24/7)</p>
                                <a href="tel:+919876543210" className="text-xl font-semibold hover:text-gray-200">+91 7008165856</a>
                            </div>
                        </div>
                        
                        {/* Email */}
                        <div className="flex items-center space-x-4">
                            <Mail className="w-6 h-6 flex-shrink-0" style={{ color: ORANGE }} />
                            <div>
                                <p className="text-sm font-light uppercase">General Inquiries</p>
                                <a href="mailto:info@chayaroadlines.com" className="text-xl font-semibold hover:text-gray-200">info@chayaroadlines.com</a>
                            </div>
                        </div>

                        {/* WhatsApp/Chat */}
                         <div className="flex items-center space-x-4">
                            <MessageSquare className="w-6 h-6 flex-shrink-0" style={{ color: ORANGE }} />
                            <div>
                                <p className="text-sm font-light uppercase">Quick Support</p>
                                <p className="text-xl font-semibold">Chat via WhatsApp</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="pt-6 border-t border-gray-700">
                        <Clock className="w-6 h-6 mb-2" style={{ color: ORANGE }} />
                        <p className="font-semibold">Office Hours</p>
                        <p className="text-sm font-light">Mon - Fri: 9:00 AM - 6:00 PM (IST)</p>
                    </div>

                </motion.div>
            </div>
        </div>
    </section>
  );
};

// ----------------------------------------------------------------------
// 3. LOCATION AND MAP SECTION
// ----------------------------------------------------------------------
const LocationMap = () => (
    <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <h2 className="text-4xl font-extrabold text-center mb-4" style={{ color: NAVY }}>
                Find Our Headquarters
            </h2>
            <p className="text-xl text-gray-600 text-center mb-12">
                Visit us or send mail to our main transit hub.
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Address Box */}
                <motion.div
                    className="p-8 rounded-xl shadow-lg border-l-4 h-full"
                    style={{ borderColor: ORANGE }}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <MapPin className="w-10 h-10 mb-4" style={{ color: NAVY }} />
                    <h3 className="text-2xl font-bold mb-2" style={{ color: NAVY }}>Corporate Address</h3>
                    <p className="text-lg text-gray-700">
                        Chaya Roadlines HQ <br/>
                        123 Global Transit Hub, <br/>
                        Roadlines City, State, 543210
                    </p>
                </motion.div>
                
                {/* Map Placeholder (Spans 2/3) */}
                <motion.div 
                    className="lg:col-span-2 h-96 bg-gray-300 rounded-xl shadow-xl flex items-center justify-center text-gray-600 text-2xl"
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    [Placeholder for Embedded Interactive Map]
                </motion.div>
            </div>
        </div>
    </section>
);

// ----------------------------------------------------------------------
// 4. MAIN CONTACT US PAGE COMPONENT
// ----------------------------------------------------------------------
const ContactUsPage = () => {
  return (
    <>
      <ContactHero />
      <ContactFormAndInfo />
      {/* <LocationMap /> */}
      {/* <Footer /> integration would follow */}
    </>
  );
};

export default ContactUsPage;