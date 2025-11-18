import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Truck, Bus, ArrowRight, Mail, CornerDownRight } from 'lucide-react';

// --- COLOR PALETTE (Consistent with all sections) ---
const NAVY_HEX = '#0F172A'; // Deep Midnight Blue
const ORANGE_HEX = '#FF6600'; // Dynamic Orange Accent

// --- IMAGE PLACEHOLDERS (Replace with your assets) ---
const HERO_BG_IMAGE = "https://images.unsplash.com/photo-1544773228-d88661601cc5?q=80&w=1740&auto-format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"; 

const IMAGE_FTL = "https://img.freepik.com/premium-photo/sleek-white-truck-parked-outside-modern-warehouse-with-workers-unloading-organized-cardboard-box_1387204-3242.jpg?semt=ais_hybrid&w=740&q=80";
const IMAGE_LTL = "https://img.freepik.com/free-photo/high-angle-delivery-truck-boxes_23-2148790067.jpg?semt=ais_hybrid&w=740&q=80";
const IMAGE_WAREHOUSE = "https://media.istockphoto.com/id/1405246054/photo/empty-warehouse-in-logistic-center.jpg?s=612x612&w=0&k=20&c=G2GPj8tAeTs71u3hHD9qze_8F41KsoTpopbW94CcRYs=";
const IMAGE_BUS_TRAVEL = "https://media.istockphoto.com/id/1197014116/photo/travel-company-bus.jpg?s=612x612&w=0&k=20&c=IuJZJW5QbNpzToIOnZ0rY4hLQ-F4GIc-iechEQlf_Wc=";
const IMAGE_PRIVATE_RENTAL = "https://media.istockphoto.com/id/1320795558/photo/signing-on-the-agreement-term-of-car-rental-service-business-and-transportation-service.jpg?s=612x612&w=0&k=20&c=hc4z-DWUnx-O9u3AgtEQclZdFfWnO2Ch8heHJg5Q06U=";

// --- Framer Motion Variants ---
const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
};

// --- Data for Services ---
const logisticsServices = [
    {
        title: 'Full Truck Load (FTL)',
        subtitle: 'Dedicated Fleet for Massive Shipments',
        description: 'When volume, speed, and security are paramount, our FTL service guarantees that the entire truck is dedicated exclusively to your cargo. This minimizes handling, reduces transit time, and ensures a direct, safe route from origin to destination.',
        features: ['Exclusive use of vehicle', 'Direct route and faster delivery', 'Ideal for high-value or fragile goods'],
        imgSrc: IMAGE_FTL,
        alt: 'Large truck on a highway',
        isReversed: false, // Image on Right
        contactLink: '#contact'
    },
    {
        title: 'Less-than-Truckload (LTL)',
        subtitle: 'Smart, Cost-Effective Freight Consolidation',
        description: 'Perfect for smaller consignments that don\'t require a full truck. Our LTL service consolidates your cargo with others, offering significant cost savings while maintaining scheduling consistency and reliable delivery across our expansive network.',
        features: ['Cost-efficient for small loads', 'Scheduled national routes', 'Minimal carbon footprint per shipment'],
        imgSrc: IMAGE_LTL,
        alt: 'Cargo parcels inside a warehouse',
        isReversed: true, // Image on Left
        contactLink: '#contact'
    },
    {
        title: 'Warehouse & Storage Solutions',
        subtitle: 'Secure, Managed Inventory Facilities',
        description: 'Our strategically located warehousing facilities provide seamless continuity to your supply chain. We offer secure, climate-controlled storage, inventory management, and cross-docking services tailored to your logistical needs.',
        features: ['Secure, modern facilities', 'Flexible storage durations', 'Inventory management support'],
        imgSrc: IMAGE_WAREHOUSE,
        alt: 'Shelves inside a large warehouse',
        isReversed: false, // Image on Right
        contactLink: '#contact'
    },
];

const travelServices = [
    {
        title: 'Inter-City Bus Travel',
        subtitle: 'Comfortable, Punctual Passenger Service',
        description: 'Beyond freight, Chaya Roadlines offers premium passenger transportation. Our modern fleet of coaches provides a safe, comfortable, and reliable way to travel between major hubs, featuring spacious seating and punctual schedules.',
        features: ['Comfortable, modern coaches', 'Scheduled departures and arrivals', 'Safe and reliable inter-city travel'],
        imgSrc: IMAGE_BUS_TRAVEL,
        alt: 'Luxury coach bus on road',
        isReversed: true, // Image on Left
        contactLink: '#contact'
    },
    {
        title: 'Private Fleet Rental',
        subtitle: 'Custom Travel for Groups and Events',
        description: 'Rent our state-of-the-art coaches, minivans, or sleeper buses for private tours, corporate outings, weddings, or group events. Enjoy tailored routes, professional drivers, and unmatched comfort for any occasion.',
        features: ['Tailored routes and scheduling', 'Professional, certified drivers', 'Flexible fleet sizes and options'],
        imgSrc: IMAGE_PRIVATE_RENTAL,
        alt: 'A modern minivan and coach rental',
        isReversed: false, // Image on Right
        contactLink: '#contact'
    },
];


// --- 1. REDESIGNED HERO BANNER Component (Compact) ---
const ServicePageHeroBanner = () => (
    <motion.section 
        className="relative h-72 py-16 overflow-hidden flex items-center"
        style={{ backgroundColor: NAVY_HEX }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
    >
        {/* Subtle Background Pattern (Optional: use an image or pattern overlay) */}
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
                    style={{ color: ORANGE_HEX }}
                >
                    Total Transport Solutions
                </p>
                <h1 className="text-5xl md:text-6xl font-extrabold leading-tight text-white">
                    Our Integrated Services
                </h1>
            </motion.div>
        </div>
    </motion.section>
);

// --- 2. Service Detail Block Component (Alternating Layout - Reused) ---
const ServiceDetailBlock = ({ service, index }) => {
    const { title, subtitle, description, features, imgSrc, alt, isReversed, contactLink } = service;
    
    const textOrder = isReversed ? 'lg:order-2' : 'lg:order-1';
    const imageOrder = isReversed ? 'lg:order-1' : 'lg:order-2';
    const borderColor = title.includes('Travel') ? ORANGE_HEX : NAVY_HEX;
    
    return (
        <motion.div 
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-20 border-b border-gray-200"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={sectionVariants}
        >
            {/* Image Column */}
            <div className={`w-full ${imageOrder}`}>
                <div 
                    className="h-96 rounded-2xl overflow-hidden shadow-2xl" 
                    style={{ border: `6px solid ${borderColor}` }}
                >
                    <img 
                        src={imgSrc} 
                        alt={alt} 
                        className="w-full h-full object-cover transition duration-500 hover:scale-[1.03]"
                    />
                </div>
            </div>

            {/* Details/Text Column */}
            <div className={`w-full ${textOrder}`}>
                <p 
                    className={`text-sm font-semibold uppercase tracking-[0.2em] mb-2`}
                    style={{ color: ORANGE_HEX }}
                >
                    {subtitle}
                </p>
                <h3 className={`text-4xl font-extrabold mb-5`} style={{ color: NAVY_HEX }}>
                    {title}
                </h3>
                
                <p className="text-lg text-gray-700 mb-6">{description}</p>

                {/* Features List */}
                <ul className="space-y-3 mb-8 text-gray-600">
                    {features.map((feature, i) => (
                        <li key={i} className="flex items-start">
                            <CornerDownRight className="w-5 h-5 mr-3 flex-shrink-0" style={{ color: NAVY_HEX }} />
                            <span>{feature}</span>
                        </li>
                    ))}
                </ul>

                {/* Contact CTA */}
                <Link 
                    to="/contact"
                    className={`inline-flex items-center px-8 py-3 text-lg font-bold rounded-lg text-white transition duration-300 shadow-md transform hover:scale-[1.02]`}
                    style={{ backgroundColor: ORANGE_HEX }}
                >
                    {title.includes('Travel') ? 
                        <Bus className="w-5 h-5 mr-3" /> : 
                        <Truck className="w-5 h-5 mr-3" />
                    }
                    Inquire about {title}
                </Link>
            </div>
        </motion.div>
    );
};

// --- 3. CTA Section Component (Re-using design) ---
const FinalCTASection = () => (
    <motion.section 
        className={`py-18 text-white`}
        style={{ backgroundColor: NAVY_HEX }}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.5 }}
        variants={sectionVariants}
    >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
            <div className="max-w-4xl mx-auto">
                <p className={`text-lg font-semibold uppercase tracking-[0.2em] mb-3`} style={{ color: ORANGE_HEX }}>
                    Take the Next Step
                </p>
                <h2 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
                    Ready to Start Shipping or Traveling?
                </h2>
                <p className="text-xl font-light mb-12 max-w-3xl mx-auto text-gray-200">
                    Get a personalized quote and discover how Chaya Roadlines can optimize your logistics and travel needs.
                </p>
                <Link 
                    to="/contact"
                    className={`inline-flex items-center justify-center px-12 py-5 text-xl font-extrabold rounded-full text-white transition duration-300 shadow-2xl shadow-orange-500/40 transform hover:scale-[1.05]`}
                    style={{ backgroundColor: ORANGE_HEX }}
                >
                    {/* <Mail className="w-6 h-6 mr-3" /> */}
                    Contact Sales & Support
                </Link>
            </div>
        </div>
    </motion.section>
);


// --- MAIN PAGE COMPONENT ---
const ServicesPage = () => {
    // Combine all services for mapping
    const allServices = [
        ...logisticsServices,
        ...travelServices
    ];

    return (
        <main>
            {/* 1. New Compact Page Hero Banner */}
            <ServicePageHeroBanner />

            {/* 2. Main Services Content (Alternating Detail Blocks) */}
            <section className="py-12 bg-white">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                    
                    {/* Header for the detailed section */}
                    {/* <div className="max-w-4xl mx-auto text-center mb-16">
                        <h2 className={`text-4xl md:text-5xl font-extrabold leading-tight`} style={{ color: NAVY_HEX }}>
                            Our Integrated Service Portfolio
                        </h2>
                        <p className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto">
                            Explore our comprehensive transport, logistics, and passenger travel solutions designed for performance and reliability.
                        </p>
                    </div> */}

                    {/* Service Detail Blocks */}
                    <div className="divide-y divide-gray-100">
                        {allServices.map((service, index) => (
                            <ServiceDetailBlock 
                                key={index}
                                service={service}
                                index={index}
                            />
                        ))}
                    </div>

                </div>
            </section>

            {/* 3. Closing Call to Action */}
            <FinalCTASection />
            
        </main>
    );
};

export default ServicesPage;