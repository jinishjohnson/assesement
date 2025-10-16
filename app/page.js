"use client"
import BannerCarousel from "@/components/ui/Banner";
import { LayoutTextFlip } from "@/components/ui/LayoutTextFlip";
import dynamic from 'next/dynamic';
import About from "@/components/ui/about";
import Service from "@/components/ui/service";
import Client from "@/components/ui/client";
import Slider from "@/components/ui/slider";  
import Impression from "@/components/ui/Title";
import Why from "@/components/ui/why";
import Footer from "@/components/Footer";
import Contact from "@/components/ui/Contact";





const Testimonals = dynamic(() => import("@/components/ui/Testimonals"), { ssr: false });




const products = [
  {
    title: "Moonbeam",
    link: "https://moonbeam.design",
    thumbnail:
      "/Logo.png",
  },
  {
    title: "Cursor",
    link: "https://cursor.so",
    thumbnail:
      "/Logo2.png",
  },
  {
    title: "Rogue",
    link: "https://rogue.studio",
    thumbnail:
      "/Logo.png",
  },

  {
    title: "Editorially",
    link: "https://editorially.com",
    thumbnail:
      "/Logo2.png",
  },
  {
    title: "Editrix AI",
    link: "https://editrix.ai",
    thumbnail:
      "/Logo.png",
  },
  {
    title: "Pixel Perfect",
    link: "https://app.pixelperfect.quest",
    thumbnail:
      "/Logo2.png",
  },

  {
    title: "Algochurn",
    link: "https://algochurn.com",
    thumbnail:
      "/Logo.png",
  },
  {
    title: "Aceternity UI",
    link: "https://ui.aceternity.com",
    thumbnail:
      "/Logo2.png",
  },
  {
    title: "Tailwind Master Kit",
    link: "https://tailwindmasterkit.com",
    thumbnail:
      "/Logo.png",
  },
  {
    title: "SmartBridge",
    link: "https://smartbridge.com",
    thumbnail:
      "/Logo2.png",
  },
  {
    title: "Renderwork Studio",
    link: "https://renderwork.studio",
    thumbnail:
      "/Logo.png",
  },

  {
    title: "Creme Digital",
    link: "https://cremedigital.com",
    thumbnail:
      "/Logo2.png",
  },
  {
    title: "Golden Bells",
    link: "https://goldenbellsacademy.com",
    thumbnail:
      "/Logo.png",
  },
  {
    title: "Invoker Labs",
    link: "https://invoker.labs",
    thumbnail:
      "/Logo2.png",
  },
  {
    title: "E Free Invoice",
    link: "https://efreeinvoice.com",
    thumbnail:
      "/Logo.png",
  },
];

export default function Home() {
  console.log("Home component rendering.");
  return (
    <>
    <div className="w-full h-[100vh] bg-[#f5f5f5]/20">
      <BannerCarousel />
      <About />
      <Service />
      <Client />
      <Slider />
      <Testimonals />
      <Why />
      <Impression />
      <Contact />
      <Footer />
    



    </div>
  

    </>
  );
}
