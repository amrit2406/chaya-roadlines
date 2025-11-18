import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
    Bus, Map, Users, Heart, Wifi, Clock, DollarSign, 
    ArrowRight, Smartphone, Shield, Route 
} from 'lucide-react';

// --- Brand Colors ---
const NAVY = '#003366';
const ORANGE = '#FF6600';
const BG_LIGHT_BLUE = '#E6F0FF';
const TEXT_GRAY = '#4B5563';
const HERO_BG_IMAGE =
    "https://images.unsplash.com/photo-1544773228-d88661601cc5?q=80&w=1740&auto-format&fit=crop&ixlib=rb-4.0.3";
const IMAGE_SCHEDULED =
    "https://media.istockphoto.com/id/1197014116/photo/travel-company-bus.jpg?s=612x612&w=0&k=20&c=IuJZJW5QbNpzToIOnZ0rY4hLQ-F4GIc-iechEQlf_Wc=";
const IMAGE_CHARTER =
    "https://media.istockphoto.com/id/1320795558/photo/signing-on-the-agreement-term-of-car-rental-service-business-and-transportation-service.jpg?s=612x612&w=0&k=20&c=hc4z-DWUnx-O9u3AgtEQclZdFfWnO2Ch8heHJg5Q06U=";

// Motion Variants
const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
};

// ----------------------------------------------------------------------
// 1. HERO BANNER
// ----------------------------------------------------------------------
const TravelHero = () => (
    <motion.section
        className="relative h-72 py-16 overflow-hidden flex items-center shadow-lg"
        style={{ backgroundColor: NAVY }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
    >
        <div
            className="absolute inset-0 bg-cover bg-center opacity-10"
            style={{ backgroundImage: `url(${HERO_BG_IMAGE})` }}
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center relative z-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
            >
                <p
                    className="text-md font-semibold uppercase tracking-[0.2em] mb-3"
                    style={{ color: ORANGE }}
                >
                    Scheduled Routes & Private Charter
                </p>
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-white">
                    Premium Passenger Mobility
                </h1>
            </motion.div>
        </div>
    </motion.section>
);

// ----------------------------------------------------------------------
// 2. TRAVEL SERVICE CATEGORIES
// ----------------------------------------------------------------------
const TravelServiceCategories = () => {
    const services = [
        {
            title: 'Scheduled Inter-City Travel',
            detail:
                'Fixed-route services connecting major city centers. Punctual, comfortable, and the most reliable way to travel between metros.',
            image: IMAGE_SCHEDULED,
            cta: 'Call us now',
            color: NAVY,
            icon: Bus,
            reverse: false,
        },
        {
            title: 'Private Fleet Rentals',
            detail:
                'Bespoke transport solutions for corporate events, family tours, or large group logistics.',
            image: IMAGE_CHARTER,
            cta: 'Request a Rental Quote',
            color: ORANGE,
            icon: Users,
            reverse: true,
        },
    ];

    return (
        <section id="travel-services" className="py-18 bg-white">
            <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl">
                {/* <motion.h2
                    className="text-4xl font-extrabold text-center mb-4"
                    style={{ color: NAVY }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={sectionVariants}
                >
                    Solutions for Every Traveler
                </motion.h2>

                <motion.p
                    className="text-xl text-center mb-20 max-w-3xl mx-auto"
                    style={{ color: TEXT_GRAY }}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    variants={sectionVariants}
                >
                    Seamlessly move individuals or entire groups with our flexible and reliable mobility options.
                </motion.p> */}

                <div className="space-y-24">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            className={`flex flex-col lg:flex-row gap-12 items-center ${
                                service.reverse ? 'lg:flex-row-reverse' : ''
                            }`}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={sectionVariants}
                        >
                            {/* Text Content */}
                            <div className="lg:w-1/2">
                                <service.icon className="w-12 h-12 mb-4" style={{ color: service.color }} />

                                <h3 className="text-4xl font-bold mb-4" style={{ color: NAVY }}>
                                    {service.title}
                                </h3>

                                <p className="text-lg mb-8" style={{ color: TEXT_GRAY }}>
                                    {service.detail}
                                </p>

                                {/* REPLACED <a> WITH <Link> */}
                                <Link
                                    to="/contact"
                                    className="inline-flex items-center px-8 py-3 font-semibold rounded-full text-white transition duration-300 transform hover:brightness-110"
                                    style={{ backgroundColor: service.color }}
                                >
                                    {service.cta}
                                    <ArrowRight className="w-4 h-4 ml-2" />
                                </Link>
                            </div>

                            {/* Image */}
                            <div className="lg:w-1/2 shadow-2xl rounded-xl overflow-hidden">
                                <div
                                    className="w-full h-80 bg-cover bg-center transition-transform duration-500 hover:scale-[1.03]"
                                    style={{ backgroundImage: `url(${service.image})` }}
                                ></div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ----------------------------------------------------------------------
// 3. COMFORT & AMENITIES
// ----------------------------------------------------------------------
const ComfortAmenities = () => {
    const trustFeatures = [
        {
            title: 'Advanced Safety Monitoring',
            icon: Shield,
            detail: 'Real-time GPS tracking, driver fatigue alerts, and rigorous daily vehicle checks.',
        },
        {
            title: 'Guaranteed Punctuality',
            icon: Clock,
            detail: 'Strict route optimization ensures you reach your destination exactly on time.',
        },
        {
            title: 'Dedicated App & Support',
            icon: Smartphone,
            detail: '24/7 customer service and mobile app for booking and tracking.',
        },
    ];

    return (
        <section className="py-24 md:py-32" style={{ backgroundColor: BG_LIGHT_BLUE }}>
            <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl">
                <motion.div
                    className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.3 }}
                    variants={sectionVariants}
                >
                    {/* Left Column */}
                    <div>
                        <p className="text-lg font-semibold uppercase tracking-widest mb-3" style={{ color: ORANGE }}>
                            The Trust Factor
                        </p>

                        <h2 className="text-4xl font-extrabold mb-6" style={{ color: NAVY }}>
                            Safety, Punctuality, and Peace of Mind.
                        </h2>

                        <p className="text-lg mb-8" style={{ color: TEXT_GRAY }}>
                            We don't just move people — we ensure every journey is safe, comfortable, and reliable.
                        </p>

                        <div className="space-y-6">
                            {trustFeatures.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    className="flex items-start space-x-4 p-4 rounded-lg bg-white shadow-md hover:shadow-lg"
                                    initial={itemVariants.hidden}
                                    whileInView={itemVariants.visible}
                                    viewport={{ once: true, amount: 0.5 }}
                                    transition={{ delay: index * 0.15 }}
                                >
                                    <feature.icon className="w-6 h-6 mt-1" style={{ color: NAVY }} />

                                    <div>
                                        <h4 className="text-lg font-bold" style={{ color: NAVY }}>
                                            {feature.title}
                                        </h4>

                                        <p className="text-sm" style={{ color: TEXT_GRAY }}>
                                            {feature.detail}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="p-8 rounded-xl shadow-2xl" style={{ backgroundColor: NAVY }}>
                        <h3 className="text-3xl font-bold text-white mb-6">Premium Onboard Experience</h3>

                        <ul className="space-y-6 text-white">
                            <li className="flex items-center space-x-3">
                                <Wifi className="w-6 h-6" style={{ color: ORANGE }} />
                                <div>Complimentary High-Speed Wi-Fi</div>
                            </li>

                            <li className="flex items-center space-x-3">
                                <Heart className="w-6 h-6" style={{ color: ORANGE }} />
                                <div>Ergonomic Reclining Seats</div>
                            </li>

                            <li className="flex items-center space-x-3">
                                <DollarSign className="w-6 h-6" style={{ color: ORANGE }} />
                                <div>Transparent, Affordable Fares</div>
                            </li>

                            <li className="flex items-center space-x-3">
                                <Route className="w-6 h-6" style={{ color: ORANGE }} />
                                <div>Optimized Route Mapping</div>
                            </li>
                        </ul>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

// ----------------------------------------------------------------------
// 4. FINAL CTA
// ----------------------------------------------------------------------
const FinalCTA = () => (
    <motion.section
        className="py-18"
        style={{ backgroundColor: ORANGE }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={sectionVariants}
    >
        <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-7xl text-center">
            <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white">
                Ready to Book Your Journey?
            </h2>

            <p className="text-xl mb-10 text-white opacity-90 max-w-3xl mx-auto">
                Secure your seat or request a personalized fleet rental today.
            </p>

            {/* REPLACED <a> WITH <Link> */}
            <Link
                to="/contact"
                className="inline-flex text-white items-center px-10 py-4 text-xl font-extrabold rounded-full transition duration-300 shadow-xl transform hover:scale-[1.05]"
                style={{ backgroundColor: NAVY }}
            >
                Start Your Booking
                {/* <Map className="w-5 h-5 ml-3" /> */}
            </Link>
        </div>
    </motion.section>
);

// ----------------------------------------------------------------------
// 5. MAIN PAGE
// ----------------------------------------------------------------------
const TravelPage = () => {
    return (
        <main className="font-sans">
            <TravelHero />
            <TravelServiceCategories />
            {/* <ComfortAmenities /> */}
            <FinalCTA />
        </main>
    );
};

export default TravelPage;
