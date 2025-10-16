import React, { useEffect } from 'react'
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  { id: 1, title: "Project 1", img: "/sr1.jpg", desc: "A brief description of Project 1." },
  { id: 2, title: "Project 2", img: "/sr2.jpg", desc: "A brief description of Project 2." },
  { id: 3, title: "Project 3", img: "/sr3.jpg", desc: "A brief description of Project 3." },
  { id: 4, title: "Project 4", img: "/sr4.jpg", desc: "A brief description of Project 4." },
];

const Portfolio = () => {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.to(".recent-work-section", { opacity: 1, y: 0, duration: 1, scrollTrigger: ".recent-work-section" });
    }
  }, []);

  return (
    <div className='px-4 sm:px-8 md:px-12 lg:px-20 w-full min-h-screen bg-gradient-to-b from-[#050505] to-[#f5f5f5] py-12'>      
      <h1 className='text-center text-2xl sm:text-3xl font-bold text-white mb-8'>Latest Projects</h1>
      <div className='mt-4 p-4 sm:p-6 md:p-8 bg-grey-800/30 backdrop-blur-lg rounded-3xl text-white recent-work-section border border-gray-700 shadow-lg'>
        <h2 className='text-xl sm:text-2xl font-semibold mb-4'>Recent Work Section</h2>
        <p className='text-sm sm:text-base'>This is where you can showcase your recent projects. Add images, descriptions, and links here.</p>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4'>
          {projects.map((p) => (
            <div key={p.id} className='bg-gray-700 p-4 sm:p-6 rounded-lg'>
              <img src={p.img} alt={p.title} className='w-full h-32 sm:h-40 md:h-48 object-cover rounded-md mb-2' />
              <h3 className='text-lg sm:text-xl font-semibold'>{p.title}</h3>
              <p className='text-xs sm:text-sm'>{p.desc}</p>
            </div>
          ))}
        </div>
        <div className='mt-4'>
          <button className='bg-white text-blue-400 px-4 py-2 rounded-md hover:bg-blue-500  hover:text-white transition duration-300'>
            View All Projects
          </button>
        </div>
      </div>
    </div>
  );
}

export default Portfolio;
