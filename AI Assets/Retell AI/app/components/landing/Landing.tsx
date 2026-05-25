"use client";

import type { SessionInfo } from "../types";
import { CostOfWaiting } from "./CostOfWaiting";
import { CredibilityBio } from "./CredibilityBio";
import { CredibilityStats } from "./CredibilityStats";
import { DemoCta } from "./DemoCta";
import { FinalCta } from "./FinalCta";
import { FooterBar } from "./FooterBar";
import { Hero } from "./Hero";
// import { Listen } from "./Listen"; // hidden until real audio lands
import { Nav } from "./Nav";
import { Tension } from "./Tension";
import { ValueProposition } from "./ValueProposition";
// import { VideoSection } from "./VideoSection"; // hidden until real video lands
import { WhatDemoProves } from "./WhatDemoProves";

interface Props {
  onComplete: (session: SessionInfo) => void;
}

export function Landing({ onComplete }: Props) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      {/* <VideoSection /> */}
      <CredibilityStats />
      <ValueProposition />
      <Tension />
      {/* <Listen /> */}
      <CostOfWaiting />
      <WhatDemoProves />
      <CredibilityBio />
      <DemoCta onComplete={onComplete} />
      <FinalCta />
      <FooterBar />
    </div>
  );
}
