import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Truck, ShieldCheck, Globe, Clock, User, Award, ArrowRight } from 'lucide-react';

// --- COLOR PALETTE (Consistent with previous sections) ---
const NAVY_HEX = '#0F172A'; // Deep Midnight Blue
const ORANGE_HEX = '#FF6600'; // Dynamic Orange Accent

// Placeholder image URL for the left side of the split layout
const WHY_CHOOSE_US_IMAGE = "https://media.istockphoto.com/id/1850894851/photo/white-trucks-driving-on-the-highway-winding-through-forested-landscape-in-autumn-colors-at.jpg?s=612x612&w=0&k=20&c=5KaNdlRaAw1LTIL2mLhU3I8R3Im6z48nxhLbvKnGHrU="; // Replace with a more specific image later

const WhyChooseUs = () => {

    const features = [
        { 
            title: 'Integrated Solutions', 
            description: 'We handle both logistics and travel, offering a single, seamless point of contact for all your road transport needs.', 
            icon: Globe,
            theme: 'primary' 
        },
        { 
            title: 'Unwavering Reliability', 
            description: 'Decades of experience ensure your cargo and passengers reach their destination safely and without disruption.', 
            icon: ShieldCheck,
            theme: 'accent'
        },
        { 
            title: 'National Fleet Network', 
            description: 'A vast fleet of well-maintained vehicles, from heavy cargo trucks to comfortable luxury coaches, ready 24/7.', 
            icon: Truck,
            theme: 'primary'
        },
        { 
            title: 'Guaranteed On-Time', 
            description: 'Our proprietary route optimization and dedicated staff ensure industry-leading punctuality for all shipments and travel.', 
            icon: Clock,
            theme: 'accent'
        },
        // { 
        //     title: 'Customer-First Approach', 
        //     description: 'Dedicated account managers and 24/7 support ensure you always have access to quick and reliable assistance.', 
        //     icon: User,
        //     theme: 'primary'
        // },
        // { 
        //     title: 'Award-Winning Safety', 
        //     description: 'Committed to the highest safety standards in both cargo handling and passenger transport operations.', 
        //     icon: Award,
        //     theme: 'accent'
        // },
    ];

    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i) => ({ 
            opacity: 1, 
            y: 0,
            transition: { 
                delay: i * 0.1, 
                type: "spring", 
                stiffness: 100, 
                damping: 15
            } 
        }),
    };

    const IconWrapper = ({ Icon, theme }) => {
        const color = theme === 'primary' ? NAVY_HEX : ORANGE_HEX;
        const bgColor = theme === 'primary' ? NAVY_HEX + '10' : ORANGE_HEX + '10';

        return (
            <div 
                className="w-12 h-12 p-3 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: bgColor }}
            >
                <Icon className="w-6 h-6" style={{ color: color }} />
            </div>
        );
    };

    return (
        <section 
            id="why-choose-us" 
            className="py-18 bg-white"
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                {/* Main Grid for Split Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Left Column: Image */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.3 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative h-[450px] md:h-[600px] rounded-3xl overflow-hidden shadow-2xl shadow-blue-300/40"
                    >
                        <img 
                            src={WHY_CHOOSE_US_IMAGE} 
                            alt="Why Choose Chaya Roadlines" 
                            className="w-full h-full object-cover object-center" 
                        />
                        {/* Overlay text/badge */}
                        <div className="absolute bottom-6 left-6 px-6 py-3 bg-white text-lg font-bold rounded-full shadow-lg" style={{ color: NAVY_HEX }}>
                            Your Trusted Partner
                        </div>
                    </motion.div>

                    {/* Right Column: Content */}
                    <div>
                        <div className="max-w-xl lg:max-w-none text-center lg:text-left mb-12">
                            <p 
                                className={`text-md font-semibold uppercase tracking-[0.2em] mb-3 inline-block px-3 py-1 rounded-full bg-orange-100`}
                                style={{ color: ORANGE_HEX }}
                            >
                                The Chaya Roadlines Advantage
                            </p>
                            <h2 
                                className={`text-4xl md:text-5xl font-extrabold mb-4 leading-tight`}
                                style={{ color: NAVY_HEX }}
                            >
                                Why Businesses and Families Trust Us
                            </h2>
                            <p className="text-xl text-gray-700">
                                It's not just transport; it's a promise of safety, efficiency, and reliability on every route.
                            </p>
                        </div>

                        {/* Feature Cards Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    custom={index}
                                    initial="hidden"
                                    whileInView="visible" // Use whileInView for scroll-based animation
                                    viewport={{ once: true, amount: 0.2 }} // Trigger when 20% visible
                                    variants={cardVariants}
                                    className="p-6 bg-gray-50 rounded-2xl shadow-lg border-b-4 hover:shadow-xl transition duration-500 transform hover:scale-[1.02] h-full flex flex-col"
                                    style={{ 
                                        borderBottomColor: feature.theme === 'primary' ? NAVY_HEX : ORANGE_HEX 
                                    }} 
                                >
                                    <IconWrapper Icon={feature.icon} theme={feature.theme} />
                                    
                                    <h3 
                                        className={`text-xl font-bold mb-2`}
                                        style={{ color: NAVY_HEX }}
                                    >
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 text-base">{feature.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div> {/* End of Main Grid */}
                
                {/* CTA Banner at the Bottom - Remains full width */}
                <div 
                    className="mt-24 p-12 rounded-2xl text-center shadow-2xl"
                    style={{ backgroundColor: NAVY_HEX }} 
                >
                    <p className="text-3xl font-extrabold mb-4 text-white">
                        Ready to experience reliable road transport?
                    </p>
                    <Link 
                        to="/contact" 
                        className={`inline-flex items-center px-12 py-5 text-xl font-extrabold rounded-full text-white transition duration-300 shadow-2xl shadow-orange-500/40 transform hover:scale-[1.05]`}
                        style={{ backgroundColor: ORANGE_HEX }} 
                    >
                        Request a Consultation 
                        <ArrowRight className="w-6 h-6 ml-3" />
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default WhyChooseUs;