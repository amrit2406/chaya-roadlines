import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';

// Import Swiper styles (Crucial for Swiper to work correctly)
import 'swiper/css';
import 'swiper/css/pagination';

// --- COLOR PALETTE (Consistent with previous sections) ---
const NAVY_HEX = '#0F172A'; // Deep Midnight Blue
const ORANGE_HEX = '#FF6600'; // Dynamic Orange Accent

// Custom Dark Background for a richer contrast
const BG_CUSTOM_DARK = '#1E2933'; // Slightly darker slate for more depth

// Placeholder avatar image for testimonials
const PLACEHOLDER_AVATAR = "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const testimonials = [
    {
        name: 'Priya Sahu',
        company: 'TechNova Logistics Head',
        quote: 'Chaya Roadlines is our go-to partner for FTL services. Their on-time guarantee is unmatched, and the real-time tracking gives us complete peace of mind. Truly reliable service.',
        service: 'Logistics (FTL)',
        avatar: "https://img.freepik.com/premium-vector/account-icon-user-icon-vector-graphics_292645-552.jpg?semt=ais_hybrid&w=740&q=80", 
    },
    {
        name: 'Ravi Kumar',
        company: 'Family Tour Organizer',
        quote: 'We rented a coach for our annual family trip. The vehicle was spotless, comfortable, and the driver was professional and friendly. Excellent experience from booking to drop-off.',
        service: 'Travel (Private Rental)',
        avatar: "https://img.freepik.com/premium-vector/account-icon-user-icon-vector-graphics_292645-552.jpg?semt=ais_hybrid&w=740&q=80", 
    },
    {
        name: 'Suresh Patra',
        company: 'E-commerce Startup Owner',
        quote: 'Their LTL and express services have been crucial for our growth. They manage our small parcels with the same efficiency as large shipments. Highly recommend their seamless operations.',
        service: 'Logistics (LTL/Express)',
        avatar: "https://img.freepik.com/premium-vector/account-icon-user-icon-vector-graphics_292645-552.jpg?semt=ais_hybrid&w=740&q=80", 
    },
    {
        name: 'Anjali Dash',
        company: 'Inter-City Traveler',
        quote: 'The bus travel service is always punctual and the seating is very comfortable. It’s the safest and most reliable way to travel between cities. A great alternative to rail.',
        service: 'Travel (Bus Service)',
        avatar: "https://img.freepik.com/premium-vector/account-icon-user-icon-vector-graphics_292645-552.jpg?semt=ais_hybrid&w=740&q=80", 
    },
    {
        name: 'Gaurav Pradhan',
        company: 'Manufacturing Unit Head',
        quote: 'Warehouse solutions from Chaya Roadlines have streamlined our inventory. Secure, accessible, and professionally managed. A critical part of our supply chain.',
        service: 'Logistics (Warehouse)',
        avatar: "https://img.freepik.com/premium-vector/account-icon-user-icon-vector-graphics_292645-552.jpg?semt=ais_hybrid&w=740&q=80", 
    },
];

const TestimonialSection = () => {

    return (
        <section 
            id="testimonials" 
            className="py-18" 
            style={{ backgroundColor: BG_CUSTOM_DARK }} 
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
                
                {/* Section Header */}
                <div className="max-w-4xl mx-auto text-center mb-16">
                    <p 
                        className={`text-md font-semibold uppercase tracking-[0.2em] mb-3 inline-block px-4 py-2 rounded-full text-white`}
                        style={{ backgroundColor: ORANGE_HEX }} 
                    >
                        What Our Clients Say
                    </p>
                    <h2 
                        className="text-4xl md:text-5xl font-extrabold text-white leading-tight"
                    >
                        Trusted by Leaders & Families Alike
                    </h2>
                </div>

                {/* Swiper Slider Container */}
                <div className="max-w-7xl mx-auto">
                    <Swiper
                        modules={[Pagination, Autoplay]}
                        spaceBetween={30} // Consistent spacing between cards
                        slidesPerView={1}
                        loop={true}
                        centeredSlides={false}
                        autoplay={{
                            delay: 4500, // Slightly faster autoplay
                            disableOnInteraction: false,
                        }}
                        // pagination={{ clickable: true }}
                        breakpoints={{
                            640: { // For small desktops / large tablets
                                slidesPerView: 2,
                                spaceBetween: 20,
                            },
                            1024: { // For desktop
                                slidesPerView: 3,
                                spaceBetween: 30, // Optimized space for 3 cards
                            },
                        }}
                        className="pb-16"
                    >
                        {/* NOTE: For branding consistency, ensure your global CSS targets the Swiper pagination dots to use ORANGE_HEX. 
                            Example CSS: .swiper-pagination-bullet-active { background: #FF6600 !important; }
                        */}
                        
                        {testimonials.map((testimonial, index) => (
                            <SwiperSlide key={index}>
                                <motion.div
                                    // Bolder card styling with subtle hover effect
                                    className="bg-white p-8 rounded-2xl shadow-xl flex flex-col h-full min-h-[350px] transition duration-300 hover:shadow-2xl hover:scale-[1.02] transform"
                                    style={{ 
                                        borderTop: `6px solid ${ORANGE_HEX}`, // Bold top border
                                        // Complex gradient border option (requires more setup but looks great)
                                        // borderImage: `linear-gradient(to right, ${ORANGE_HEX}, ${NAVY_HEX}) 1`,
                                        // borderTopWidth: '6px',
                                        // borderStyle: 'solid',
                                    }}
                                >
                                    <Quote className={`w-10 h-10 mb-6`} style={{ color: ORANGE_HEX }} />
                                    
                                    {/* Quote Text */}
                                    <p className="text-xl md:text-xl font-medium italic text-gray-800 flex-grow mb-8 leading-relaxed">
                                        "{testimonial.quote}"
                                    </p>

                                    <div className="mt-auto pt-6 border-t border-gray-200 flex items-center">
                                        {/* Avatar Image */}
                                        <div className="w-12 h-12 rounded-full overflow-hidden mr-4 flex-shrink-0 border-2" style={{ borderColor: NAVY_HEX }}>
                                            <img 
                                                src={testimonial.avatar} 
                                                alt={testimonial.name} 
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                        <div>
                                            <p 
                                                className={`text-lg font-extrabold`} 
                                                style={{ color: NAVY_HEX }}
                                            >
                                                {testimonial.name}
                                            </p>
                                            <p className="text-sm text-gray-500">{testimonial.company}</p>
                                            {/* Service Tag - Highlighted */}
                                            <p 
                                                className={`text-xs mt-2 font-bold uppercase tracking-wider inline-block px-2 py-0.5 rounded-full`} 
                                                style={{ color: ORANGE_HEX, backgroundColor: ORANGE_HEX + '1A' }} // Using alpha for background
                                            >
                                                {testimonial.service}
                                            </p>
                                        </div>
                                    </div>
                                </motion.div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>
            </div>
        </section>
    );
};

export default TestimonialSection;