import Hero from "@/components/landing/Hero";
import Stats from "@/components/landing/Stats";
import Pricing from "@/components/landing/Pricing";
import FAQ from "@/components/landing/FAQ";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";
import Testimonials from "@/components/landing/Testimonials";
import WhyChooseUs from "@/components/landing/WhyChooseUs";
import Solution from "@/components/landing/Solution";
import HowItWorks from "@/components/landing/HowItWorks";
export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Stats />
        <Solution />
        <Testimonials />
        <WhyChooseUs />
        <HowItWorks />
        {/* <Pricing /> */}
        {/* <FAQ /> */}
        <CTA />
      </main>
      <Footer />
    </>
  );
}
