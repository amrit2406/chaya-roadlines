import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer"; 
import { Link } from "react-router-dom"; // *** Import for React Router DOM ***
import { Target, TrendingUp, Users, Clock, Zap } from "lucide-react"; // Refined Icons
import about from "../../assets/chaya-about.png"; // Original Asset Import

// --- COLOR PALETTE (Consistent with Hero Section) ---
const NAVY = "#0F172A"; // Deep Midnight Blue
const ORANGE = "#FF6600"; // Dynamic Orange Accent

const AboutSection = () => {
  // Framer Motion configuration for scroll reveal (ORIGINAL CODE KEPT)
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.7, // Slightly longer for a smoother reveal
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 }, // Increased y for more dramatic effect
    visible: { opacity: 1, y: 0 },
  };

  // Enhanced Stats for better icon fit
  const stats = [
    { value: "5+", label: "Years of Service", icon: Clock }, // Changed Users to Clock
    { value: "1M+", label: "Kilometers Covered", icon: TrendingUp },
    { value: "98%", label: "On-Time Delivery", icon: Target },
    
  ];

  return (
    // Outer container: Increased vertical padding and a very light background
    <motion.section
      ref={ref}
      variants={sectionVariants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="py-18 bg-white" // Use white and rely on stat cards for contrast
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        
        {/* --- Section Header --- */}
        <motion.div
          className="max-w-4xl mx-auto text-center mb-16"
          variants={itemVariants}
        >
          <p
            className="text-md font-semibold uppercase tracking-[0.2em] mb-3 inline-block px-3 py-1 rounded-full bg-orange-100"
            style={{ color: ORANGE }}
          >
            Our Heritage, Your Future
          </p>
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight" style={{ color: NAVY }}>
            Dedicated to Movement, Excellence, and Trust
          </h2>
        </motion.div>

        {/* --- Content Grid: Text & Image --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          
          {/* Left Column: Core Text */}
          <div className="lg:pr-10">
            <motion.p
              className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed"
              variants={itemVariants}
            >
              Established over 5 years ago, Chaya Roadlines has evolved
              into a cornerstone of India's transport and travel sector. We are
              built on a foundation of trust, timely service, and unwavering
              commitment to our customers.
            </motion.p>

            <motion.p
              className="text-lg md:text-xl text-gray-800 mb-10 p-4 border-l-4 rounded-r-lg bg-gray-50/50 italic font-medium"
              style={{ borderLeftColor: ORANGE }}
              variants={itemVariants}
            >
              Our dual expertise in logistics and passenger travel
              allows us to provide holistic solutions. Whether you need
              reliable, end-to-end cargo delivery or comfortable, safe
              inter-city travel, we ensure the journey is smooth and efficient.
            </motion.p>

            {/* CTA Button using Link from react-router-dom */}
            <motion.div variants={itemVariants}>
                <Link
                    to="/about" // React Router destination path
                    className="inline-flex items-center justify-center px-10 py-4 text-lg font-bold rounded-xl text-white transition duration-300 shadow-xl hover:shadow-2xl hover:scale-[1.02] transform"
                    style={{ backgroundColor: NAVY }} // Primary Dark background
                >
                    {/* <Users className="w-5 h-5 mr-2" /> */}
                    More About Us
                </Link>
            </motion.div>
          </div>

          {/* Right Column: Image Presentation */}
          <motion.div className="flex justify-center" variants={itemVariants}>
            <div className="w-full max-w-lg rounded-3xl overflow-hidden relative">
              <img
                src={about} 
                alt="Chaya Roadlines history or services"
                className="w-full h-full object-cover max-h-[450px] transition duration-500 hover:scale-[1.03]"
              />
              {/* Decorative Corner Badge */}
              {/* <div 
                  className="absolute top-0 right-0 p-3 transform translate-x-1/4 -translate-y-1/4 rounded-full" 
                  style={{ backgroundColor: ORANGE }}
              >
                  <Zap className="w-8 h-8 text-white" />
              </div> */}
            </div>
          </motion.div>
        </div>

        {/* --- Company Stats/Metrics --- */}
        <div className="mt-20">
            <motion.h3 
                className="text-center text-2xl font-bold mb-10 uppercase tracking-widest text-gray-500"
                variants={itemVariants}
            >
                Key Performance Indicators
            </motion.h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {stats.map((stat, index) => (
                    <motion.div
                        key={index}
                        // Modern Card Styling with light background and shadow
                        className="text-center p-8 rounded-2xl bg-gray-50 border-t-4 border-b-4 border-transparent hover:border-orange-500 transition duration-300 shadow-lg hover:shadow-xl"
                        variants={itemVariants}
                    >
                        <stat.icon
                            className="w-10 h-10 mx-auto mb-4 p-2 rounded-full"
                            style={{ color: ORANGE, backgroundColor: NAVY + '10' }} // Light navy background for icon
                        />
                        <p
                            className="text-4xl font-extrabold mb-1"
                            style={{ color: NAVY }}
                        >
                            {stat.value}
                        </p>
                        <p className="text-lg font-medium uppercase tracking-wider text-gray-500 mt-2">
                            {stat.label}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </motion.section>
  );
};

export default AboutSection;