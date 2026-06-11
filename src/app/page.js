"use client";

import { LightsProvider } from "@/components/Lights";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import PullCord from "@/components/PullCord";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Collections from "@/components/Collections";
import MochiWall from "@/components/MochiWall";
import Customizer from "@/components/Customizer";
import Story from "@/components/Story";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <LightsProvider>
      <SmoothScroll />
      <Preloader />
      <Nav />
      <PullCord />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <MochiWall />
        <Customizer />
        <Story />
      </main>
      <Footer />
    </LightsProvider>
  );
}
