import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { StudioIntro } from "@/components/home/StudioIntro";
import { Services } from "@/components/home/Services";
import { Process } from "@/components/home/Process";
import { Testimonials } from "@/components/home/Testimonials";
import { FinalCTA } from "@/components/home/FinalCTA";

export const metadata: Metadata = {
  title: { absolute: "SimpleDesign - Independent Creative Studio" },
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <StudioIntro />
      <Services />
      <Process />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
