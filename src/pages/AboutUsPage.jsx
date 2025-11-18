import React from 'react';
import { motion } from 'framer-motion';
import { Target, TrendingUp, Users, Shield, Clock, Handshake, Globe, Star } from 'lucide-react';

// --- Replicating Brand Colors ---
const NAVY = '#003366'; // Primary
const ORANGE = '#FF6600'; // Accent
const BG_LIGHT_GREY = '#F7F8FC'; // Light background

// Framer Motion variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
};

// ----------------------------------------------------------------------
// 1. ABOUT PAGE HERO BANNER (Mission Statement)
// ----------------------------------------------------------------------
const AboutHero = () => (
    <div className="relative py-20 text-center" style={{ backgroundColor: NAVY, color: 'white' }}>
        <motion.div
            className="container mx-auto px-6 md:px-12 lg:px-24"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.p
                className="text-lg font-medium tracking-widest uppercase mb-4" 
                style={{ color: ORANGE }}
                variants={itemVariants}
            >
                Our Heritage of Movement
            </motion.p>
            <motion.h1
                className="text-5xl sm:text-6xl font-extrabold leading-tight max-w-4xl mx-auto mb-6"
                variants={itemVariants}
            >
                Building Trust, Delivering Excellence, Since 1970.
            </motion.h1>
            <motion.p
                className="text-xl max-w-3xl mx-auto font-light"
                variants={itemVariants}
            >
                We are committed to providing the safest, most reliable road transport for both cargo and passengers across the nation.
            </motion.p>
        </motion.div>
    </div>
);

// ----------------------------------------------------------------------
// 2. MISSION & VISION SECTION (Two-Column Feature)
// ----------------------------------------------------------------------
const MissionVision = () => (
    <section className="py-20 md:py-28" style={{ backgroundColor: BG_LIGHT_GREY }}>
        <div className="container mx-auto px-6 md:px-12 lg:px-24">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Left: Mission */}
                <motion.div
                    className="p-8 rounded-xl shadow-2xl h-full"
                    style={{ backgroundColor: NAVY, color: 'white' }}
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <Target className="w-12 h-12 mb-4" style={{ color: ORANGE }} />
                    <h2 className="text-3xl font-bold mb-3">Our Mission</h2>
                    <p className="text-lg font-light">
                        To seamlessly connect communities and commerce through efficient, safe, and technologically-advanced road transport solutions, setting the benchmark for reliability in logistics and travel.
                    </p>
                </motion.div>

                {/* Right: Vision */}
                <motion.div
                    className="p-8 rounded-xl h-full border-4"
                    style={{ borderColor: ORANGE }}
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <TrendingUp className="w-12 h-12 mb-4" style={{ color: ORANGE }} />
                    <h2 className="text-3xl font-bold mb-3" style={{ color: NAVY }}>Our Vision</h2>
                    <p className="text-lg text-gray-700">
                        To be the most preferred and respected road transport brand in the region, recognized for our commitment to customer satisfaction, employee welfare, and sustainable growth.
                    </p>
                </motion.div>
            </div>
        </div>
    </section>
);

// ----------------------------------------------------------------------
// 3. CORE VALUES SECTION (Grid of 6 Values)
// ----------------------------------------------------------------------
const CoreValues = () => {
    const values = [
        { title: 'Safety First', icon: Shield, detail: 'Prioritizing the well-being of our people and your cargo above all else.' },
        { title: 'Punctuality', icon: Clock, detail: 'Commitment to strict adherence to schedules and delivery deadlines.' },
        { title: 'Integrity', icon: Handshake, detail: 'Operating with transparency, honesty, and ethical accountability.' },
        { title: 'Reliability', icon: Globe, detail: 'Ensuring consistent, predictable service across our national network.' },
        { title: 'Customer Focus', icon: Users, detail: 'Building long-term partnerships through responsive, personalized service.' },
        { title: 'Excellence', icon: Star, detail: 'Continuously seeking improvements in service quality and operations.' },
    ];

    return (
        <section className="py-20 md:py-28 bg-white">
            <div className="container mx-auto px-6 md:px-12 lg:px-24">
                <h2 className="text-4xl font-extrabold text-center mb-4" style={{ color: NAVY }}>
                    The Values That Drive Us
                </h2>
                <p className="text-xl text-gray-600 text-center mb-16">
                    Our foundation is built upon principles that ensure a better journey for everyone.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {values.map((value, index) => (
                        <motion.div
                            key={index}
                            className="p-6 rounded-xl border-b-4 shadow-md hover:shadow-xl transition duration-300 h-full"
                            style={{ borderBottomColor: ORANGE, backgroundColor: BG_LIGHT_GREY }}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <value.icon className="w-10 h-10 mb-3" style={{ color: NAVY }} />
                            <h3 className="text-xl font-bold mb-2" style={{ color: NAVY }}>{value.title}</h3>
                            <p className="text-gray-600">{value.detail}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

// ----------------------------------------------------------------------
// 4. MAIN ABOUT US PAGE COMPONENT
// ----------------------------------------------------------------------
const AboutUsPage = () => {
  return (
    <>
      <AboutHero />
      <MissionVision />
      <CoreValues />
      {/* Leadership/Team Section or Final CTA would follow */}
      {/* <CTASection /> */}
    </>
  );
};

export default AboutUsPage;