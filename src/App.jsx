// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { Home } from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LogisticsPage from "./pages/LogisticsPage";
import TravelPage from "./pages/TravelPage";
import AboutUsPage from "./pages/AboutUsPage";
import ContactUsPage from "./pages/ContactUsPage";
import BookingPage from "./pages/BookingPage";
import ServicesPage from "./pages/ServicesPage";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Navbar />
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutUsPage />} />
              <Route path="/logistics" element={<LogisticsPage />} />
              <Route path="/travel" element={<TravelPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/contact" element={<ContactUsPage />} />
              <Route path="/booking" element={<BookingPage />} />
            </Routes>
          </AnimatePresence>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
