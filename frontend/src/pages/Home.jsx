import React from 'react';
import { SEO } from '../components/common/SEO';
import { HeroSection } from '../components/home/HeroSection';
import { AboutSection } from '../components/home/AboutSection';
import { TreatmentsSection } from '../components/home/TreatmentsSection';
import { HydraFacialSection } from '../components/home/HydraFacialSection';
import { WhyChooseUs } from '../components/home/WhyChooseUs';
import { DoctorSection } from '../components/home/DoctorSection';
import { FeaturedProducts } from '../components/home/FeaturedProducts';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { AppointmentCTA } from '../components/home/AppointmentCTA';

export const Home = () => {
  return (
    <>
      <SEO 
        title="Home"
        description="Fatima's General & Laser Skin Hair Clinic - Consultation • Treatment • Care. Led by Dr. Parvez Shaikh (MBBS). General Medicine, Skin & Hair treatments in Jogeshwari West, Mumbai. Book confirmed appointment online."
      />
      <HeroSection />
      <AboutSection />
      <TreatmentsSection />
      <HydraFacialSection />
      <WhyChooseUs />
      <DoctorSection />
      <FeaturedProducts />
      <TestimonialsSection />
      <AppointmentCTA />
    </>
  );
};
