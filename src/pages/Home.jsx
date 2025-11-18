import AboutSection from "../components/home/AboutSection";
import ContactSection from "../components/home/ContactSection";
import CTASection from "../components/home/CtaSec";
import FAQSection from "../components/home/FAQSection";
import HeroSection from "../components/home/Hero";
import ServicesSection from "../components/home/ServicesSection";
import TestimonialSection from "../components/home/TestimonialSection";
import WhyChooseUs from "../components/home/WhyChooseUs";



export const Home = () => {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <WhyChooseUs />
      <FAQSection />
      <TestimonialSection />
      <ContactSection />
      <CTASection />
    </main>
  );
};