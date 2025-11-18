import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Bus, Truck, Zap, User, MessageSquare, MapPin } from 'lucide-react';

// --- Replicating Brand Colors ---
const NAVY = '#003366'; // Primary - Deep Blue
const ORANGE = '#FF6600'; // Accent - Bright Orange
const WHATSAPP_GREEN = '#25D366'; // WhatsApp brand color
const BG_LIGHT_GREY = '#F7F8FC'; // Light background
const TEXT_GRAY = '#696969ff'; // Light background

// Framer Motion variants
const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};
const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100 } },
};

// ----------------------------------------------------------------------
// 1. BOOKING PAGE HERO BANNER
// ----------------------------------------------------------------------
const BookingHero = () => (
    <div className="relative py-24 md:py-32 text-center shadow-lg" style={{ backgroundColor: NAVY, color: 'white' }}>
        <motion.div
            className="container mx-auto px-6 md:px-12 lg:px-24"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            <motion.p
                className="text-md font-semibold tracking-widest uppercase mb-4" 
                style={{ color: ORANGE }}
                variants={itemVariants}
            >
                Instant Quotation & Direct Contact
            </motion.p>
            <motion.h1
                className="text-5xl sm:text-6xl font-extrabold leading-tight max-w-4xl mx-auto"
                variants={itemVariants}
            >
                Quick Booking via WhatsApp
            </motion.h1>
            <motion.p 
                className="text-xl mt-3 text-gray-300"
                variants={itemVariants}
            >
                Select your service, fill in the details, and send us your request in one click.
            </motion.p>
        </motion.div>
    </div>
);

// ----------------------------------------------------------------------
// 2. WHATSAPP BOOKING FORM (FIXED AND REDESIGNED)
// ----------------------------------------------------------------------
const WhatsappBookingForm = () => {
    const [serviceType, setServiceType] = useState('Logistics'); // 'Logistics' or 'Travel'
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        email: '',
        details: '' // General field for specific details
    });
    const [logistics, setLogistics] = useState({
        origin: '',
        destination: '',
        cargoType: '',
        weight: ''
    });
    const [travel, setTravel] = useState({
        route: '',
        date: '',
        pax: '',
        tripType: 'Scheduled'
    });
    const [whatsappLink, setWhatsappLink] = useState('');

    const handleFormChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubFormChange = (e) => {
        if (serviceType === 'Logistics') {
            setLogistics({ ...logistics, [e.target.name]: e.target.value });
        } else {
            setTravel({ ...travel, [e.target.name]: e.target.value });
        }
    };

    const generateWhatsappMessage = (e) => {
        e.preventDefault();
        
        // WhatsApp API link (replace with your actual number, including country code)
        const whatsappNumber = "+917008165856"; 
        
        let message = `*NEW BOOKING REQUEST - ${serviceType.toUpperCase()}*\n\n`;
        message += `*Customer Info:*\n`;
        message += `Name: ${formData.name || 'N/A'}\n`;
        message += `Phone: ${formData.phone || 'N/A'}\n`;
        message += `Email: ${formData.email || 'N/A'}\n\n`;

        if (serviceType === 'Logistics') {
            message += `*Logistics Details:*\n`;
            message += `Origin: ${logistics.origin || 'N/A'}\n`;
            message += `Destination: ${logistics.destination || 'N/A'}\n`;
            message += `Cargo Type: ${logistics.cargoType || 'N/A'}\n`;
            message += `Approx. Weight: ${logistics.weight || 'N/A'}\n`;
        } else {
            message += `*Travel Details:*\n`;
            message += `Trip Type: ${travel.tripType || 'N/A'}\n`;
            message += `Route/Destination: ${travel.route || 'N/A'}\n`;
            message += `Date: ${travel.date || 'N/A'}\n`;
            message += `Passengers/Group Size: ${travel.pax || 'N/A'}\n`;
        }
        
        message += `\n*Additional Details:*\n${formData.details || 'N/A'}`;
        
        const encodedMessage = encodeURIComponent(message);
        
        const link = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
        setWhatsappLink(link);
    };

    const Step = ({ number, title, icon: Icon, active, color }) => (
        <div className="flex items-center space-x-4">
            <div 
                className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-lg transition duration-300 ${active ? 'text-white shadow-lg' : 'text-gray-500 border-2 border-gray-400'}`}
                style={{ backgroundColor: active ? color : 'transparent', borderColor: active ? color : 'gray' }}
            >
                {number}
            </div>
            <p className={`font-semibold text-lg ${active ? 'font-bold' : 'text-gray-700'}`}>{title}</p>
        </div>
    );

    return (
        <section className="py-18" style={{ backgroundColor: BG_LIGHT_GREY }}>
            <div className="container mx-auto px-6 md:px-12 lg:px-24 max-w-6xl">
                
                <motion.div 
                    className="p-8 md:p-12 bg-white rounded-2xl shadow-2xl md:grid md:grid-cols-3 gap-12"
                    initial="hidden"
                    whileInView="visible"
                    variants={containerVariants}
                    viewport={{ once: true }}
                >
                    {/* --- LEFT COLUMN: STEPPER / VISUAL GUIDE --- */}
                    <motion.div className="md:col-span-1 border-r border-gray-200 pr-6 hidden md:block" variants={itemVariants}>
                        <h2 className="text-2xl font-bold mb-8" style={{ color: NAVY }}>How It Works</h2>
                        <div className="space-y-6 relative">
                            {/* <div className="absolute left-5 top-0 bottom-0 w-0.5" style={{ backgroundColor: BG_LIGHT_GREY }}></div> */}
                            <Step number={1} title="Select Service" icon={Truck} active={true} color={serviceType === 'Logistics' ? NAVY : ORANGE} />
                            <Step number={2} title="Enter Details" icon={User} active={true} color={serviceType === 'Logistics' ? NAVY : ORANGE} />
                            <Step number={3} title="Send via WhatsApp" icon={Send} active={!!whatsappLink} color={WHATSAPP_GREEN} />
                        </div>
                        <div className="mt-8 p-4 rounded-lg text-sm italic" style={{ backgroundColor: BG_LIGHT_GREY, color: TEXT_GRAY }}>
                            "Your inquiry is converted into a ready-to-send WhatsApp message for a rapid response from our team.""
                        </div>
                    </motion.div>

                    {/* --- RIGHT COLUMN: FORM --- */}
                    <motion.div className="md:col-span-2" variants={itemVariants}>
                        <h2 className="text-3xl font-extrabold mb-8" style={{ color: NAVY }}>
                            Quote Request Form
                        </h2>

                        {/* --- SERVICE TYPE SWITCH (THE FIX) --- */}
                        <div className="flex justify-start space-x-4 mb-8">
                            <button 
                                className={`flex items-center space-x-2 px-6 py-3 font-semibold rounded-full transition duration-300 ${serviceType === 'Logistics' ? 'text-white shadow-md' : 'border border-gray-300'}`}
                                style={{ backgroundColor: serviceType === 'Logistics' ? NAVY : 'white', color: serviceType === 'Logistics' ? 'white' : NAVY }}
                                onClick={() => setServiceType('Logistics')}
                            >
                                <Truck className="w-5 h-5" />
                                <span>Logistics Booking</span>
                            </button>
                            <button 
                                className={`flex items-center space-x-2 px-6 py-3 font-semibold rounded-full transition duration-300 ${serviceType === 'Travel' ? 'text-white shadow-md' : 'border border-gray-300'}`}
                                style={{ backgroundColor: serviceType === 'Travel' ? ORANGE : 'white', color: serviceType === 'Travel' ? 'white' : ORANGE }}
                                onClick={() => setServiceType('Travel')}
                            >
                                <Bus className="w-5 h-5" />
                                <span>Travel Booking</span>
                            </button>
                        </div>
                        
                        <form onSubmit={generateWhatsappMessage} className="space-y-6">
                            
                            {/* --- CONTACT INFO --- */}
                            <h3 className="text-xl font-bold pt-4" style={{ color: ORANGE }}>Your Contact Information</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input type="text" name="name" placeholder="Your Full Name*" value={formData.name} onChange={handleFormChange} required className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-600 focus:border-orange-600" />
                                <input type="tel" name="phone" placeholder="Phone Number*" value={formData.phone} onChange={handleFormChange} required className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-600 focus:border-orange-600" />
                                <input type="email" name="email" placeholder="Email (Optional)" value={formData.email} onChange={handleFormChange} className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-600 focus:border-orange-600" />
                            </div>

                            {/* --- DYNAMIC FIELDS --- */}
                            <h3 className="text-xl font-bold pt-4" style={{ color: ORANGE }}>
                                {serviceType === 'Logistics' ? 'Cargo & Route Details' : 'Travel & Passenger Details'}
                            </h3>
                            
                            <div className="p-6 rounded-lg border-2 border-dashed" style={{ borderColor: serviceType === 'Logistics' ? NAVY + '40' : ORANGE + '40' }}>
                                {serviceType === 'Logistics' ? (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <input type="text" name="origin" placeholder="Pickup Location*" value={logistics.origin} onChange={handleSubFormChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy" />
                                        <input type="text" name="destination" placeholder="Delivery Location*" value={logistics.destination} onChange={handleSubFormChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy" />
                                        <select name="cargoType" value={logistics.cargoType} onChange={handleSubFormChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy text-gray-700">
                                            <option value="" disabled>Cargo Type*</option>
                                            <option value="FTL">Full Truck Load (FTL)</option>
                                            <option value="LTL">Less Than Truckload (LTL)</option>
                                            <option value="Special">Special/Heavy Cargo</option>
                                        </select>
                                        <input type="text" name="weight" placeholder="Approx. Weight/Volume" value={logistics.weight} onChange={handleSubFormChange} className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-navy" />
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <select name="tripType" value={travel.tripType} onChange={handleSubFormChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 text-gray-700">
                                            <option value="Scheduled">Scheduled Bus Service</option>
                                            <option value="Private">Private Coach Rental</option>
                                        </select>
                                        <input type="text" name="route" placeholder="Route/Destination*" value={travel.route} onChange={handleSubFormChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600" />
                                        <input type="date" name="date" placeholder="Travel Date*" value={travel.date} onChange={handleSubFormChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600 text-gray-600" />
                                        <input type="number" name="pax" placeholder="No. of Passengers/Group Size*" value={travel.pax} onChange={handleSubFormChange} required className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-600" />
                                    </div>
                                )}
                            </div>

                            {/* --- ADDITIONAL DETAILS --- */}
                            <h3 className="text-xl font-bold pt-4" style={{ color: ORANGE }}>Additional Notes</h3>
                            <textarea name="details" placeholder="Any special instructions or additional details?" value={formData.details} onChange={handleFormChange} rows="3" className="w-full p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-orange-600"></textarea>

                            {/* --- SUBMIT BUTTON --- */}
                            <button 
                                type="submit"
                                className={`w-full flex items-center justify-center px-6 py-4 font-black text-xl text-white rounded-lg shadow-xl transition duration-300 hover:shadow-2xl hover:scale-[1.01]`}
                                style={{ backgroundColor: NAVY }} 
                            >
                                <Zap className="w-5 h-5 mr-3" style={{ color: ORANGE }} />
                                Generate WhatsApp Message
                            </button>
                        </form>
                        
                        {/* --- WHATSAPP REDIRECT CTA --- */}
                        {whatsappLink && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="mt-6 p-4 rounded-lg text-center shadow-lg"
                                style={{ backgroundColor: WHATSAPP_GREEN + '1A' }}
                            >
                                <p className="font-semibold mb-3 text-lg" style={{ color: NAVY }}>
                                    Your request is ready! Click below to send it instantly.
                                </p>
                                <a 
                                    href={whatsappLink} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center px-8 py-3 font-bold text-lg text-white rounded-full shadow-md transition duration-300 hover:scale-[1.02]"
                                    style={{ backgroundColor: WHATSAPP_GREEN }}
                                >
                                    <MessageSquare className="w-5 h-5 mr-3" />
                                    Send Request via WhatsApp
                                </a>
                            </motion.div>
                        )}
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

// ----------------------------------------------------------------------
// 3. MAIN BOOKING PAGE COMPONENT
// ----------------------------------------------------------------------
const BookingPage = () => {
    return (
        <main className="font-sans">
            <BookingHero />
            <WhatsappBookingForm />
        </main>
    );
};

export default BookingPage;