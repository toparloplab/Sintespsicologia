import Header from "@/components/layout/Header";
import Hero from "@/components/sections/Hero";
import Specialties from "@/components/sections/Specialties";
import Services from "@/components/sections/Services";
import OnlineConsultation from "@/components/sections/OnlineConsultation";
import Appointment from "@/components/sections/Appointment";
import Location from "@/components/sections/Location";
import FAQ from "@/components/sections/FAQ";
import Professional from "@/components/sections/Professional";
import FloatingContact from "@/components/layout/FloatingContact";
import Reviews from "@/components/sections/Reviews";


export default function Home() {
  return (
    <>
      <Header />

      <main>
        <Hero />
        <Specialties />
        <Professional />
        <Services />
        <Reviews />
        <OnlineConsultation />
        <Appointment />
        <FAQ />
        <Location />
      </main>
      <FloatingContact />
    </>
  );
}