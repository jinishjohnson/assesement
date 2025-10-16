import React from 'react'
import { HeroParallax } from './HeroParallax'
import { LayoutTextFlip } from './LayoutTextFlip';

const products = [
    {
        title: "Graphics Design",
        link: "#",
        thumbnail:
        "/sr2.jpg",
    },
    {
        title: "Web development",
        link: "#",
        thumbnail:
        "/sr3.jpg",
    },
    {
        title: "SEO",
        link: "#",
        thumbnail:
        "./sr4.jpg",
    },
    {
      title: "Digital Marketing",
      link: "",
      thumbnail:
        "/sr1.jpg",
    },
    
    
];

const banner = () => {
  return (
    <>
    <div className="relative w-full h-[100vh]">
        <video src="https://www.pexels.com/download/video/6558419/" autoPlay loop muted className="w-full h-full object-cover">
            <source src="https://www.pexels.com/download/video/6558419/" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent flex items-center justify-center">
        <LayoutTextFlip/>
        </div>
    </div>
    
    
    </>
  )
}

export default banner