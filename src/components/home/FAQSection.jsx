import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

// --- COLOR PALETTE (Consistent with previous sections) ---
const NAVY_HEX = '#0F172A'; // Deep Midnight Blue
const ORANGE_HEX = '#FF6600'; // Dynamic Orange Accent

const FAQSection = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleFAQ = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const faqItems = [
        {
            question: 'How can I track my shipment with Chaya Roadlines?',
            answer: 'You can track your shipment using the "Track Shipment" feature in our Navbar. Simply enter your unique tracking ID/Bill number on the designated page, and you will receive real-time updates on your cargo\'s location and estimated delivery time.',
            category: 'Logistics',
        },
        {
            question: 'What types of passenger travel services do you offer?',
            answer: 'We offer two primary travel services: **Inter-City Bus Travel** with comfortable, scheduled coaches connecting major hubs, and **Private Fleet Rental** for corporate events, group tours, and customized travel needs.',
            category: 'Travel',
        },
        {
            question: 'What is the difference between FTL and LTL services?',
            answer: 'FTL (Full Truck Load) means the entire truck is dedicated to your cargo alone, ideal for large shipments. LTL (Less-than-Truckload) involves sharing truck space with other shipments, offering a more cost-effective solution for smaller consignments.',
            category: 'Logistics',
        },
        {
            question: 'Do you provide insurance for goods in transit?',
            answer: 'Yes, we provide comprehensive transit insurance options for all cargo shipments. Details regarding coverage and cost can be discussed with our logistics team when booking your service.',
            category: 'Logistics',
        },
        {
            question: 'How do I book a private coach for a group tour?',
            answer: 'You can book a private coach by visiting the "Fleet & Travel" section or by contacting our dedicated travel team directly via the phone number or email listed in the Contact section. We will tailor the vehicle and route to your specific itinerary.',
            category: 'Travel',
        },
    ];
    
    // Framer Motion variants for answer toggle
    const answerVariants = {
        open: { opacity: 1, height: "auto", marginTop: 16 },
        collapsed: { opacity: 0, height: 0, marginTop: 0 },
    };

    // Helper component for individual FAQ item
    const FAQItem = ({ item, index }) => {
        const isOpen = openIndex === index;
        const isLogistics = item.category === 'Logistics';
        
        // Define colors based on category
        const categoryColor = isLogistics ? NAVY_HEX : ORANGE_HEX;
        const categoryBg = isLogistics ? NAVY_HEX + '10' : ORANGE_HEX + '10';

        return (
            <motion.div 
                className={`mb-4 p-5 rounded-xl border transition-all duration-300 ${isOpen ? 'border-orange-200 bg-white shadow-lg' : 'border-gray-100 bg-gray-50 hover:bg-white'}`}
                initial={false}
                animate={{ 
                    scale: isOpen ? 1.01 : 1, 
                    boxShadow: isOpen ? '0 10px 15px -3px rgba(0,0,0,0.1)' : 'none'
                }}
            >
                <button
                    className="flex justify-between items-center w-full text-left focus:outline-none"
                    onClick={() => toggleFAQ(index)}
                >
                    <span 
                        className={`text-lg font-semibold transition-colors duration-300`}
                        style={{ color: isOpen ? NAVY_HEX : '#374151' }} // Darker text when open
                    >
                        {item.question}
                    </span>
                    <ChevronDown 
                        className={`w-6 h-6 transition-transform duration-300`}
                        style={{ 
                            color: isOpen ? ORANGE_HEX : '#9CA3AF', // Orange icon when open
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' 
                        }}
                    />
                </button>

                <AnimatePresence initial={false}>
                    {isOpen && (
                        <motion.div
                            key="content"
                            initial="collapsed"
                            animate="open"
                            exit="collapsed"
                            variants={answerVariants}
                            className="overflow-hidden"
                        >
                            <div className="pt-4 text-gray-700">
                                {/* Enhanced Category Tag */}
                                <span 
                                    className={`inline-block font-bold px-3 py-1 rounded-full text-xs mb-3 uppercase tracking-wider`} 
                                    style={{ color: categoryColor, backgroundColor: categoryBg }}
                                >
                                    {item.category}
                                </span>
                                <p className="text-base leading-relaxed">{item.answer}</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        );
    };

    return (
        <section id="faq" className={`py-18 bg-slate-50`}>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    
                    {/* Left Column: Header and CTA */}
                    <motion.div 
                        className="lg:col-span-4 max-w-lg lg:max-w-none lg:sticky lg:top-10 lg:self-start"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8 }}
                    >
                        <p 
                            className={`text-md font-semibold uppercase tracking-[0.2em] mb-3 inline-block px-3 py-1 rounded-full bg-orange-100`}
                            style={{ color: ORANGE_HEX }}
                        >
                            Got Questions?
                        </p>
                        <h2 
                            className={`text-4xl md:text-5xl font-extrabold mb-4 leading-tight`}
                            style={{ color: NAVY_HEX }}
                        >
                            Common Inquiries about Our Services
                        </h2>
                        <p className="text-xl text-gray-700 mb-8">
                            We've compiled answers to the most frequent questions regarding logistics, shipping, and passenger travel.
                        </p>

                        {/* CTA for Unanswered Questions */}
                        <div className="p-6 rounded-xl border border-dashed" style={{ borderColor: NAVY_HEX + '30' }}>
                            <MessageCircle className="w-8 h-8 mb-3" style={{ color: NAVY_HEX }} />
                            <p className="text-lg font-bold mb-3" style={{ color: NAVY_HEX }}>
                                Didn't find your answer?
                            </p>
                            <Link 
                                to="/contact"
                                className={`inline-flex items-center px-6 py-3 font-semibold rounded-lg text-white transition duration-300 shadow-lg`}
                                style={{ backgroundColor: ORANGE_HEX }}
                            >
                                Contact Our Support Team
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Column: FAQ Accordion List */}
                    <motion.div 
                        className="lg:col-span-8"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="bg-white p-6 md:p-10 rounded-xl shadow-2xl shadow-blue-200/50">
                            {faqItems.map((item, index) => (
                                <FAQItem key={index} item={item} index={index} />
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
};

export default FAQSection;