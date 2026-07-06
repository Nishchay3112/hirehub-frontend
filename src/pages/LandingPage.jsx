import React from "react";

import Navbar from "../components/layout/Navbar";

import Hero from "../components/home/Hero";
import FeaturedJobs from "../components/home/FeaturedJobs";
import HowItWorks from "../components/home/HowItWorks";
import Testimonials from "../components/home/Testimonials";
import CTA from "../components/home/CTA";
import { useEffect } from "react";


const LandingPage = () => {
  // useEffect({

  // },[]);

  return (
    <div className="min-h-screen bg-slate-50">
      <main>
        <Hero />
        <FeaturedJobs />
        <HowItWorks />
        <Testimonials />
        <CTA />
      </main>
    </div>
  );
};

export default LandingPage;