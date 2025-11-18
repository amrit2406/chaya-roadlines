import React from 'react';
import { motion } from 'framer-motion';
// IMPORTANT: Assuming 'Link' is available from react-router-dom as requested.
import { Link } from 'react-router-dom'; 
import { Truck, Package, MapPin, Search, Gauge, Box, Shield, Zap, RefreshCw, Layers, ArrowRight, Bus, Users, Mail } from 'lucide-react';

// --- Replicating Brand Colors ---
const NAVY = '#003366'; // Primary
const ORANGE = '#FF6600'; // Accent
const BG_DARK_TECH = '#1A1A2E'; // Very dark blue/purple for technology section
const HERO_BG_IMAGE = "https://images.unsplash.com/photo-1544773228-d88661601cc5?q=80&w=1740&auto-format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; 

// Framer Motion variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.15 },
    },
};

const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
};

const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

// ----------------------------------------------------------------------
// 1. COMPACT HERO BANNER
// ----------------------------------------------------------------------
const PageHeroBanner = () => (
    <motion.section 
        className="relative h-72 py-16 overflow-hidden flex items-center shadow-lg"
        style={{ backgroundColor: NAVY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
    >
        {/* Subtle Background Pattern */}
        <div 
            className="absolute inset-0 bg-cover bg-center opacity-10" 
            style={{ backgroundImage: `url(${HERO_BG_IMAGE})` }}
        />
        
        {/* Content (Centered) */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center relative z-10">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            >
                <p 
                    className={`text-md font-semibold uppercase tracking-[0.2em] mb-3`}
                    style={{ color: ORANGE }}
                >
                    Logistics & Passenger Mobility
                </p>
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-white">
                    Comprehensive Road Services
                </h1>
            </motion.div>
        </div>
    </motion.section>
);


// ----------------------------------------------------------------------
// 2. CORE LOGISTICS SERVICE DETAILS
// ----------------------------------------------------------------------
const CoreServiceDetails = () => {
    const services = [
        { title: 'Full Truck Load (FTL)', icon: Truck, detail: 'Exclusive vehicle space for maximum security and direct, fast transport of large consignments.', badge: 'Dedicated', color: NAVY },
        { title: 'Less-than-Truckload (LTL)', icon: Package, detail: 'Optimized consolidation for smaller batches, offering significant cost savings without sacrificing reliability.', badge: 'Economical', color: NAVY },
        { title: 'Express & Priority', icon: Zap, detail: 'Guaranteed rapid transit and stringent deadlines met for time-critical and high-value shipments.', badge: 'Urgent', color: ORANGE },
        { title: 'Customized Special Cargo', icon: Box, detail: 'Specialized handling, permitting, and vehicles for fragile, oversized, or hazardous goods.', badge: 'Specialized', color: ORANGE },
    ];

    return (
        <section id="core-services" className="py-18 bg-white">
            <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl">
                <h2 className="text-4xl font-extrabold text-center mb-4" style={{ color: NAVY }}>
                    Our Pillars of Logistics Service
                </h2>
                <p className="text-xl text-gray-600 text-center mb-16">
                    Tailored road transport solutions for every scale and complexity.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {services.map((service, index) => (
                        <motion.div 
                            key={index}
                            className="flex items-start space-x-6 p-4 rounded-xl border border-gray-100 hover:shadow-lg transition duration-300"
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="p-3 rounded-full flex-shrink-0" style={{ backgroundColor: service.color === NAVY ? NAVY + '15' : ORANGE + '15' }}>
                                <service.icon className="w-8 h-8" style={{ color: service.color }} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-1" style={{ color: NAVY }}>{service.title}</h3>
                                <span className="inline-block text-xs font-semibold uppercase px-2 py-0.5 rounded-full mb-3" style={{ backgroundColor: service.color, color: 'white' }}>
                                    {service.badge}
                                </span>
                                <p className="text-gray-700">{service.detail}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ----------------------------------------------------------------------
// 3. TRAVEL SERVICES SECTION
// ----------------------------------------------------------------------
const TravelServicesSection = () => {
    const travelServices = [
        { title: 'Inter-City Bus Travel', icon: Bus, detail: 'Comfortable, scheduled passenger services connecting major hubs with focus on safety and punctuality.', badge: 'Scheduled', color: NAVY },
        { title: 'Private Group Rental', icon: Users, detail: 'Custom fleet rental solutions for corporate events, tours, and large group outings with professional drivers.', badge: 'Custom', color: ORANGE },
    ];

    return (
        <section className="py-20 md:py-28 bg-gray-50 border-t border-b border-gray-200">
            <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl">
                <h2 className="text-4xl font-extrabold text-center mb-4" style={{ color: NAVY }}>
                    Passenger Travel & Mobility
                </h2>
                <p className="text-xl text-gray-600 text-center mb-16">
                    Reliable and comfortable solutions for moving people, not just cargo.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
                    {travelServices.map((service, index) => (
                        <motion.div 
                            key={index}
                            className="flex items-start space-x-6 p-6 rounded-xl shadow-md border-t-4"
                            style={{ borderColor: service.color, backgroundColor: 'white' }}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <div className="p-3 rounded-full flex-shrink-0" style={{ backgroundColor: service.color === NAVY ? NAVY + '15' : ORANGE + '15' }}>
                                <service.icon className="w-8 h-8" style={{ color: service.color }} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold mb-1" style={{ color: NAVY }}>{service.title}</h3>
                                <span className="inline-block text-xs font-semibold uppercase px-2 py-0.5 rounded-full mb-3" style={{ backgroundColor: service.color, color: 'white' }}>
                                    {service.badge}
                                </span>
                                <p className="text-gray-700">{service.detail}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

// ----------------------------------------------------------------------
// 4. TECHNOLOGY & TRANSPARENCY
// ----------------------------------------------------------------------
const TechTransparency = () => {
    const features = [
        { title: 'Real-Time Global Visibility', detail: 'Pinpoint GPS tracking and geo-fencing for 100% route transparency.', icon: MapPin },
        { title: 'Proactive Alert System', detail: 'Automated notifications on delays, status changes, and successful delivery.', icon: Search },
        { title: 'AI Route Optimization', detail: 'Dynamic route calculation minimizes transit time and ensures resource efficiency.', icon: RefreshCw },
        { title: 'Digital Inventory Management', detail: 'Seamless integration with your systems for effortless digital documentation and auditing.', icon: Layers },
    ];

    return (
        <section className="py-20 md:py-28" style={{ backgroundColor: BG_DARK_TECH, color: 'white' }}>
            <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left: Headline & Image */}
                    <motion.div
                        className="pr-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.5 }}
                        variants={sectionVariants}
                    >
                        <p
                            className="text-lg font-semibold uppercase tracking-widest mb-3" 
                            style={{ color: ORANGE }}
                        >
                            Logistics, Reimagined
                        </p>
                        <h2 
                            className="text-5xl font-extrabold mb-6 leading-tight" 
                        >
                            Powered by **Intelligence** and Trust
                        </h2>
                        <p className="text-gray-300 text-lg mb-8">
                            We use advanced proprietary technology to bring unparalleled visibility and predictability to your supply chain, guaranteeing reliability you can build on.
                        </p>
                        {/* CHANGED <a> to <Link> using 'to="/quote"' */}
                        <Link 
                            to="/quote"
                            className="inline-flex items-center px-8 py-3 font-semibold rounded-full transition duration-300 border-2"
                            style={{ borderColor: ORANGE, color: ORANGE, backgroundColor: BG_DARK_TECH }}
                        >
                            Request Tech Demo <ArrowRight className="w-4 h-4 ml-2" />
                        </Link>
                    </motion.div>

                    {/* Right: Feature Grid */}
                    <div className="grid grid-cols-2 gap-8">
                        {features.map((feature, index) => (
                            <motion.div 
                                key={index} 
                                className="p-6 rounded-xl border border-gray-700 shadow-2xl transition duration-300 hover:shadow-orange-500/20"
                                style={{ backgroundColor: NAVY }}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.15 }}
                            >
                                <feature.icon className="w-10 h-10 mb-3" style={{ color: ORANGE }} />
                                <h4 className="text-xl font-bold mb-1">{feature.title}</h4>
                                <p className="text-sm text-gray-300">{feature.detail}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

// ----------------------------------------------------------------------
// 5. CLOSING CTA SECTION
// ----------------------------------------------------------------------
const FinalCTASection = () => (
    <motion.section 
        id="contact"
        className={`py-18 text-white`}
        style={{ backgroundColor: NAVY }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={sectionVariants}
    >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
            <div className="max-w-4xl mx-auto">
                <p className={`text-lg font-semibold uppercase tracking-[0.2em] mb-3`} style={{ color: ORANGE }}>
                    Take the Next Step
                </p>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                    Ready to Start Shipping or Traveling?
                </h2>
                <p className="text-xl font-light mb-12 max-w-3xl mx-auto text-gray-200">
                    Get a personalized quote and discover how our integrated solutions can optimize your business and travel needs.
                </p>
                {/* CHANGED <a> to <Link> using 'to="/contact"' */}
                <Link 
                    to="/contact"
                    className={`inline-flex items-center justify-center px-12 py-5 text-xl font-extrabold rounded-full text-white transition duration-300 shadow-2xl shadow-orange-500/40 transform hover:scale-[1.05]`}
                    style={{ backgroundColor: ORANGE }}
                >
                    {/* <Mail className="w-6 h-6 mr-3" /> */}
                    Contact Sales & Support
                </Link>
            </div>
        </div>
    </motion.section>
);


// ----------------------------------------------------------------------
// 6. MAIN LOGISTICS PAGE COMPONENT
// ----------------------------------------------------------------------
const LogisticsPage = () => {
    return (
        <main className="font-sans">
            <PageHeroBanner />
            <CoreServiceDetails />
            {/* <TravelServicesSection /> */}
            {/* <TechTransparency /> */}
            <FinalCTASection />
        </main>
    );
};

export default LogisticsPage;