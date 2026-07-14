"use client";

import { AIFeaturesSection } from '@/components/Claude/AIFeaturesSection';
import { AnalyticsPreviewSection } from '@/components/Claude/AnalyticsPreviewSection';
import { AutomationBuilderPreviewSection } from '@/components/Claude/AutomationBuilderPreviewSection';
import { FAQSection } from '@/components/Claude/FAQSection';
// import { SparklesPreview } from "@/components/Hero/Hero";
// import { InfiniteMovingCards } from "@/components/Hero/InfiniteCards";
// import Navbar from "@/components/Hero/Navbar";
// // import { DarkPricing } from "@/components/Hero/Pricing";
// // import { testimonials } from "../components/Constants/statics";
// import Features from "@/components/Hero/Features";
// import HowItWorks from "@/components/Hero/HowItWorks";
// import FAQ from "@/components/Hero/Faqs";
// import { Footer } from "@/components/Hero/Footer";



// export default function Home() {
//   return (
//     <main>
//       <Navbar />
      
//       <section className="h-screen min-h-[115vh] w-full bg-neutral-950 rounded-md !overflow-visible relative flex flex-col items-center antialiased">
//         <div className="absolute inset-0 flex flex-col items-center justify-center h-full w-full px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_35%,#223_100%)]">
//           <SparklesPreview />
//         </div>
//       </section>


//       <Features />

//       <HowItWorks />
//       <FAQ />

//       {/* <InfiniteMovingCards
//         className="md:my-[12rem] mt-[10px]"
//         items={testimonials}
//         direction="right"
//         speed="slow"
//       /> */}

//       {/* <HeroParallax products={products} /> */}
      

//       {/* <DarkPricing /> */}
//       <Footer />
//     </main>
//   );
// }


import { FeatureShowcaseSection } from '@/components/Claude/FeatureShowcaseSection'
import { FinalCTASection } from '@/components/Claude/FinalCTASection';
import {HeroSection}  from '@/components/Claude/HeroSection'

import { ProblemSolutionSection } from '@/components/Claude/ProblemSolutionSection'
import { SiteFooter } from '@/components/Claude/SiteFooter';
import { SiteNavbar } from '@/components/Claude/SiteNavbar'
// import { testimonials } from "../components/Constants/statics";
import { TestimonialsSection } from '@/components/Claude/TestimonialsSection';
import { TrustedBySection } from '@/components/Claude/TrustedBySection'
import { InfiniteMovingCards } from '@/components/Hero/InfiniteCards';
import {DarkPricing}  from '@/components/Hero/Pricing';
import { PricingSection } from '@/components/PricingSection';
import { testimonials } from '@/Constants/statics';
import React from 'react'


const page = () => {
  return (
    <>
      <SiteNavbar />
      <main>
        <HeroSection />
        {/* <TrustedBySection /> */}
        <ProblemSolutionSection />
        <DarkPricing />
        <FeatureShowcaseSection />
        <AutomationBuilderPreviewSection />
        <AIFeaturesSection />
        <AnalyticsPreviewSection />
        <TestimonialsSection />
        <InfiniteMovingCards
          className="md:my-[12rem] mt-[10px]"
          items={testimonials}
          direction="right"
          speed="slow"
        />
        <PricingSection />
        <FAQSection />
        <FinalCTASection />
        <SiteFooter/>
      </main>
    
    </>
  )
}

export default page