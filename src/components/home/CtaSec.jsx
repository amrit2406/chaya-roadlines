import React from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';   // ✅ Added React Router Link

// --- COLOR PALETTE (Consistent with previous sections) ---
const NAVY_HEX = '#0F172A'; 
const ORANGE_HEX = '#FF6600'; 

const CTASection = () => {
    const ctaVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { 
            opacity: 1, 
            y: 0, 
            transition: { duration: 0.5, staggerChildren: 0.15 } 
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 },
    };

    return (
        <motion.section 
            id="cta" 
            className="py-18 text-white"
            style={{ backgroundColor: NAVY_HEX }}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={ctaVariants}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
                
                <motion.div variants={itemVariants} className="max-w-4xl mx-auto">
                    
                    <p 
                        className="text-lg font-semibold uppercase tracking-[0.2em] mb-3"
                        style={{ color: ORANGE_HEX }}
                    >
                        Your Next Mile Starts Here
                    </p>
                    
                    <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                        Ready to Get a Free Quote?
                    </h2>
                    
                    <p className="text-xl font-light mb-12 max-w-3xl mx-auto text-gray-200">
                        Contact our specialists today to discuss your specific logistics or travel needs and receive a tailored, no-obligation estimate.
                    </p>
                    
                    {/* ⭐ Updated: Using <Link> instead of <a> */}
                    <motion.div variants={itemVariants}>
                        <Link
                            to="/contact"
                            className="inline-flex items-center justify-center px-12 py-5 text-xl font-extrabold rounded-full text-white transition duration-300 shadow-2xl shadow-orange-500/40 transform hover:scale-[1.05]"
                            style={{ backgroundColor: ORANGE_HEX }}
                        >
                            {/* <Mail className="w-6 h-6 mr-3" /> */}
                            Get Instant Quote
                            <ArrowRight className="w-5 h-5 ml-2" />
                        </Link>
                    </motion.div>

                </motion.div>
                
            </div>
        </motion.section>
    );
};

export default CTASection;
