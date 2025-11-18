import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CornerDownRight } from 'lucide-react'; // Keeping helper icons

// --- COLOR PALETTE (Consistent) ---
const NAVY_HEX = '#0F172A'; // Deep Midnight Blue (Primary for Logistics)
const ORANGE_HEX = '#FF6600'; // Dynamic Orange Accent (Primary for CTAs & Travel)

// --- IMAGE PLACEHOLDERS ---
// NOTE: Replace these placeholder URLs with paths to your actual local image assets (e.g., import FTLImage from '../../assets/ftl.jpg';)
const FTL_IMG = "https://img.freepik.com/premium-photo/sleek-white-truck-parked-outside-modern-warehouse-with-workers-unloading-organized-cardboard-box_1387204-3242.jpg?semt=ais_hybrid&w=740&q=80";
const LTL_IMG = "https://img.freepik.com/free-photo/high-angle-delivery-truck-boxes_23-2148790067.jpg?semt=ais_hybrid&w=740&q=80";
const WAREHOUSE_IMG = "https://media.istockphoto.com/id/1405246054/photo/empty-warehouse-in-logistic-center.jpg?s=612x612&w=0&k=20&c=G2GPj8tAeTs71u3hHD9qze_8F41KsoTpopbW94CcRYs=";
const EXPRESS_IMG = "https://img.freepik.com/premium-photo/plane-trucks-are-flying_37416-8.jpg?semt=ais_incoming&w=740&q=80";
const BUS_TRAVEL_IMG = "https://media.istockphoto.com/id/1197014116/photo/travel-company-bus.jpg?s=612x612&w=0&k=20&c=IuJZJW5QbNpzToIOnZ0rY4hLQ-F4GIc-iechEQlf_Wc=";
const FLEET_RENTAL_IMG = "https://media.istockphoto.com/id/1320795558/photo/signing-on-the-agreement-term-of-car-rental-service-business-and-transportation-service.jpg?s=612x612&w=0&k=20&c=hc4z-DWUnx-O9u3AgtEQclZdFfWnO2Ch8heHJg5Q06U=";


const ServicesSection = () => {
    
    const cardVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: (i) => ({ 
            opacity: 1, 
            y: 0,
            transition: { 
                delay: i * 0.1, 
                type: "spring", 
                stiffness: 80, 
                damping: 12
            } 
        }),
    };

    // Data updated to use imgSrc instead of icon
    const logisticsServices = [
        { title: 'Full Truck Load (FTL)', description: 'Dedicated trucks for large consignments, ensuring direct and swift delivery nationwide.', imgSrc: FTL_IMG, route: '/logistics/ftl' },
        { title: 'Less-than-Truckload (LTL)', description: 'Cost-effective solutions for smaller shipments by consolidating cargo with others.', imgSrc: LTL_IMG, route: '/logistics/ltl' },
        { title: 'Warehouse & Storage', description: 'Secure, modern, and strategically located storage facilities for short and long-term needs.', imgSrc: WAREHOUSE_IMG, route: '/logistics/warehouse' },
        { title: 'Express & Priority', description: 'Guaranteed rapid transport for time-sensitive materials with real-time tracking.', imgSrc: EXPRESS_IMG, route: '/logistics/express' },
    ];

    const extraServices = [
        { title: 'Inter-City Bus Travel', description: 'Comfortable, safe, and punctual coach services connecting major cities and towns.', imgSrc: BUS_TRAVEL_IMG, route: '/travel/bus' },
        { title: 'Private Fleet Rental', description: 'Rent our coaches or minivans for corporate events, tours, or private group travel.', imgSrc: FLEET_RENTAL_IMG, route: '/travel/rental' },
    ];

    // Helper Card Component: Modified to use <img> and updated layout
    const ServiceCard = ({ title, description, imgSrc, route, index }) => (
        <motion.div 
            className="p-4 rounded-2xl bg-white flex flex-col h-full transform transition duration-500 shadow-xl border-t-4 border-b-4 border-transparent hover:shadow-2xl"
            style={{ 
                borderTopColor: NAVY_HEX,
                borderBottomColor: NAVY_HEX,
                boxShadow: `0 10px 15px -3px rgba(15, 23, 42, 0.1), 0 4px 6px -2px rgba(15, 23, 42, 0.05)`,
            }}
            whileHover={{ 
                boxShadow: `0 20px 25px -5px rgba(15, 23, 42, 0.2), 0 10px 10px -5px rgba(15, 23, 42, 0.04)`, 
                y: -5 
            }}
            custom={index}
            initial="hidden"
            animate="visible"
            variants={cardVariants}
        >
            {/* Image at the top */}
            <div 
                className="w-full h-48 rounded-lg overflow-hidden mb-6"
                // style={{ border: `2px solid ${NAVY_HEX}` }}
            >
                <img 
                    src={imgSrc} 
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>
            
            {/* Heading */}
            <h3 className="text-2xl font-bold mb-3 text-slate-900">{title}</h3>
            
            {/* Description */}
            <p className="text-gray-600 flex-grow text-base mb-6">{description}</p>
            
            {/* Button */}
            {/* <Link 
                to={route} 
                className={`flex items-center text-md font-semibold mt-auto transition duration-300 hover:tracking-wider`}
                style={{ color: NAVY_HEX }} 
            >
                Explore Solution 
                <ArrowRight className="w-4 h-4 ml-2" />
            </Link> */}
        </motion.div>
    );

    // Helper Card Component for Extra Services: Modified to use <img> and updated layout
    const ExtraServiceCard = ({ title, description, imgSrc, route, index }) => (
        <motion.div
            key={index}
            custom={index + logisticsServices.length} 
            initial="hidden"
            animate="visible"
            variants={cardVariants}
            className="p-4 rounded-2xl flex flex-col space-y-4 border-l-4 shadow-md bg-white hover:shadow-lg transition duration-300 h-full"
            style={{ borderLeftColor: ORANGE_HEX }} 
        >
            {/* Image at the top */}
            <div 
                className="w-full h-46 rounded-lg overflow-hidden flex-shrink-0"
                // style={{ border: `2px solid ${ORANGE_HEX}` }}
            >
                <img 
                    src={imgSrc} 
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>
            
            {/* Heading */}
            <h4 className={`text-xl font-bold`} style={{ color: NAVY_HEX }}>{title}</h4>
            
            {/* Description */}
            <p className="text-gray-600 flex-grow mb-4">{description}</p>
            
            {/* Button */}
            {/* <Link 
                to={route} 
                className={`flex items-center text-md font-semibold hover:underline mt-auto`}
                style={{ color: ORANGE_HEX }}
            >
                Plan Your Travel
                <ArrowRight className="w-4 h-4 ml-2" />
            </Link> */}
        </motion.div>
    );

    return (
        <motion.section
            id="services"
            className="py-18 bg-slate-50 border-t border-b border-gray-100" 
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                
                {/* --- Main Section Header --- */}
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <p 
                        className={`text-md font-semibold uppercase tracking-[0.2em] mb-3 inline-block px-3 py-1 rounded-full bg-orange-100`}
                        style={{ color: ORANGE_HEX }}
                    >
                        Core Services & Capabilities
                    </p>
                    <h2 className={`text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight`}>
                        Reliable Roadlines: Our Logistics Expertise
                    </h2>
                    <p className="mt-4 text-xl text-gray-700 max-w-3xl mx-auto">
                        We deliver superior transport and supply chain solutions powered by safety, precision, and decades of operational excellence.
                    </p>
                </div>

                {/* --- 1. CORE LOGISTICS SERVICES BLOCK (4-Column Grid) --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {logisticsServices.map((service, index) => (
                        <ServiceCard 
                            key={index}
                            index={index} 
                            title={service.title}
                            description={service.description}
                            imgSrc={service.imgSrc}
                            route={service.route}
                        />
                    ))}
                </div>

                {/* --- 2. EXTRA SERVICES / VALUE ADDED BLOCK --- */}
                <div className="mt-24 max-w-6xl mx-auto">
                    <h3 
                        className={`text-3xl font-bold mb-12 text-center border-b-2 border-orange-200 pb-3`} 
                        style={{ color: NAVY_HEX }}
                    >
                        Value-Added & Extra Services
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {extraServices.map((service, index) => (
                            <ExtraServiceCard
                                key={index}
                                index={index} 
                                title={service.title}
                                description={service.description}
                                imgSrc={service.imgSrc}
                                route={service.route}
                            />
                        ))}
                    </div>
                </div>
                
                {/* Global CTA */}
                <div className="text-center mt-24">
                    <p className="text-2xl font-bold mb-6 text-gray-800">
                        Ready to start optimizing your supply chain?
                    </p>
                    <Link 
                        to="/contact" 
                        className={`inline-flex items-center px-12 py-5 text-xl font-extrabold rounded-full text-white transition duration-300 shadow-2xl shadow-orange-500/40 transform hover:scale-[1.05]`}
                        style={{ backgroundColor: ORANGE_HEX }}
                    >
                        Request a Quote Now
                        <ArrowRight className="w-6 h-6 ml-3" />
                    </Link>
                </div>

            </div>
        </motion.section>
    );
};

export default ServicesSection;