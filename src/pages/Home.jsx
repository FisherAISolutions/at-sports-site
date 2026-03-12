import React from "react";
import HeroSection from "../components/home/HeroSection";
import MetricBar from "../components/home/MetricBar";
import ShirtAnatomy from "../components/home/ShirtAnatomy";
import HowItWorks from "../components/home/HowItWorks";
import MissionSection from "../components/home/MissionSection";
import FoundersSection from "../components/shared/FoundersSection";
import CTASection from "../components/home/CTASection";

// Import local images
import StadiumImg from '../assets/images/stadium.png';
import ShirtFrontImg from '../assets/images/shirt-front.png';
import ShirtBackImg from '../assets/images/shirt-back.png';
import TylerImg from '../assets/images/tyler.jpg';
import AdamImg from '../assets/images/adam.jpg';

export default function Home() {
  return (
    <div>
      <HeroSection
        stadiumImage={StadiumImg}
        shirtFrontImage={ShirtFrontImg}
      />
      <MetricBar />
      <ShirtAnatomy
        shirtFrontImage={ShirtFrontImg}
        shirtBackImage={ShirtBackImg}
      />
      <HowItWorks />
      <MissionSection />
      <FoundersSection
        tylerImage={TylerImg}
        adamImage={AdamImg}
      />
      <CTASection />
    </div>
  );
}