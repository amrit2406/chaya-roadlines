import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom"; // *** The correct import for react-router-dom ***
import { Truck, Globe, ArrowRight } from "lucide-react"; 
import MyImage from "../../assets/chaya-hero.png"; 

// --- COLOR PALETTE (Enhanced) ---
// Primary Dark: Deep Midnight Blue (#0F172A) - Tailwind's slate-900 equivalent
// Accent Vibrant: Dynamic Orange (#FF6600)

const HeroSection = () => {
  // Framer Motion variants for staggered entrance (ORIGINAL CODE KEPT)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, 
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10,
      },
    },
  };

  return (
    // Outer container: Using a subtle background gradient for visual interest
    <section className="relative w-full overflow-hidden bg-white md:bg-gradient-to-br from-white via-sky-50 to-blue-100/30 py-20">
      
      {/* Main Content Container - Optimized Spacing and Max Width */}
      <motion.div
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full flex flex-col md:flex-row items-center justify-between gap-16"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        
        {/* Left Section: Text Content */}
        <div className="flex-1 text-center md:text-left min-w-0">
          
          {/* Pre-Header/Tagline */}
          <motion.p
            className="text-md font-bold tracking-widest uppercase mb-4 text-[#FF6600] border-l-4 border-[#FF6600] pl-3" 
            variants={itemVariants}
          >
            Your Journey, Our Commitment
          </motion.p>

          {/* Main Headline - Bigger, bolder, and better color contrast */}
          <motion.h1
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 text-[#0F172A] drop-shadow-md" 
            variants={itemVariants}
          >
            Seamless Logistics & <br className="hidden sm:inline" />
            Reliable Global Travel
          </motion.h1>

          {/* Sub-Text/Call to Value - Enhanced readability */}
          <motion.p
            className="text-lg md:text-xl font-medium max-w-xl mb-10 text-gray-700 leading-relaxed"
            variants={itemVariants}
          >
            Chaya Roadlines provides unparalleled transport and travel
            services, ensuring efficiency, safety, and peace of mind for every
            mile.
          </motion.p>

          {/* Call-to-Action (CTA) Buttons - Now using React Router Link */}
          <motion.div
            className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center md:justify-start"
            variants={itemVariants}
          >
            {/* Primary CTA Button: Use Link with 'to' prop for client-side routing */}
            <Link
              to="/booking" // React Router destination path
              className="flex items-center justify-center px-8 py-4 text-lg font-bold rounded-xl bg-[#FF6600] text-white hover:bg-[#E65C00] transition duration-300 shadow-2xl shadow-orange-500/50 transform hover:scale-[1.03] active:scale-100"
            >
              {/* <Truck className="w-6 h-6 mr-2" /> */}
              Get a Free Quote
            </Link>

            {/* Secondary CTA Button: Use Link with 'to' prop */}
            <Link
              to="/services" // React Router destination path
              className="flex items-center justify-center px-8 py-4 text-lg font-semibold rounded-xl border-2 border-[#0F172A] text-[#0F172A] hover:bg-[#0F172A] hover:text-white transition duration-300 transform hover:shadow-lg"
            >
              {/* <Globe className="w-6 h-6 mr-2" /> */}
              Explore Our Services
              <ArrowRight className="w-5 h-5 ml-2" />
            </Link>
          </motion.div>
        </div>

        {/* Right Section: Illustrative Image/Graphic - Highly Visual and Structured */}
        <motion.div
          className="flex-1 flex justify-center md:justify-end mt-12 md:mt-0 w-full max-w-lg"
          variants={itemVariants}
        >
          {/* Card Wrapper for Image */}
          <div className="relative p-2 md:p-4rounded-3xl w-full">
             <img
                src={MyImage}
                alt="Logistics illustration"
                className="w-full h-80 sm:h-96 object-contain rounded-[20px] transform hover:rotate-1 transition duration-700 ease-in-out"
              />
              {/* Feature Badge Overlay */}
              <div className="absolute bottom-6 left-6 px-4 py-2 bg-[#0F172A] text-white font-bold rounded-full shadow-xl">
                  5+ Years Experience
              </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;