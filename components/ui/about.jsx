"use client"
import React,{useState} from 'react';
import Image from 'next/image';



const About = () => {
    const [isShow,setIsShow] = useState(false);
    const handleShow = () => {
        setIsShow(!isShow);
    }

  return (
    <div className="bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 py-12 sm:py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-12">
          <div className="flex flex-col justify-center px-2 sm:px-4">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white after:content-[''] after:mt-2 after:h-1 after:w-full after:bg-indigo-600 after:rounded-bl-md">
              About Us
            </h2>
            <p className={`mt-3 sm:mt-4 max-w-3xl text-base sm:text-lg text-gray-500 dark:text-gray-400 text-justify ${isShow ? 'opacity-0':'opacity-100 transition-all duration-500' }`}>
              We are a team of passionate developers and designers who love to
              build beautiful and functional web applications. Our mission is to
              help businesses and individuals bring their ideas to life.lorem ipsum dolor sit amet consectetur adipisicing elit. Quia, voluptas.
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur ex voluptatum animi architecto! Dolores deserunt nostrum cum odit id, necessitatibus earum ratione iusto laboriosam, libero rem. Debitis libero blanditiis sint?
            </p>
            <div className="mt-5 sm:mt-6">
              <a
                href="#"
                className="inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-3 py-1 sm:px-5 sm:py-3 text-sm sm:text-base font-medium text-white shadow-sm hover:bg-indigo-700 hover:scale-105 transition-all duration-300"
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="flex items-center justify-center">
            <Image
              src="/assets/abt.png"
              alt="Working"
              width={500}
              height={500}
              className="h-auto w-full max-w-xs sm:max-w-sm md:max-w-md rounded-lg shadow-lg object-cover cursor-pointer"
              onClick={handleShow}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;