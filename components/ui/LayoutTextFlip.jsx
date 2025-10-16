"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";




export const LayoutTextFlip = ({
  text = "We serve you with",
  words = ["Digital Marketing", "Websites", "SEO", "Google Ads"],
  duration = 3000
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, duration);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
    <div className="absolute backdrop-blur-md p-4 rounded-3xl top-1/3 transform translate-y-1/2 pt-5 flex flex-col mx-auto  items-center justify-start">
      <div className="flex items-center justify-center">
        <motion.span
          layoutId="subtext"
          className="text-2xl text-white px-4 font-[400px] tracking-tight drop-shadow-lg md:text-5xl">
          {text}
        </motion.span>
        <motion.span
          layout
          className="relative w-fit overflow-hidden rounded-md border border-transparent bg-white px-4 py-2 font-sans text-2xl font-bold tracking-tight text-black shadow-sm ring shadow-black/10 ring-black/10 drop-shadow-lg md:text-4xl dark:bg-neutral-900 dark:text-white dark:shadow-sm dark:ring-1 dark:shadow-white/10 dark:ring-white/10">
          <AnimatePresence mode="popLayout">
            <motion.span
              key={currentIndex}
              initial={{ y: -40, filter: "blur(10px)" }}
              animate={{
                y: 0,
                filter: "blur(0px)",
              }}
              exit={{ y: 50, filter: "blur(10px)", opacity: 0 }}
              transition={{
                duration: 0.5,
              }}
              className={cn("inline-block whitespace-nowrap")}>
              {words[currentIndex]}
            </motion.span>
          </AnimatePresence>
        </motion.span>
        </div>
        <div className="mt-4">

        <motion.h1 className="text-[18px] font-[400px] text-blue/80">
          We are the No.1 Digital Marketing Partners in Bengaluru
        </motion.h1>
      </div>
      <div className="mt-4">
        <motion.button
          layoutId="button"
          className="block px-6 py-2 border border-[#007bff] text-[#007bff] font-semibold rounded-md hover:bg-[#007bff] hover:text-white transition duration-300">
          Get Started
        </motion.button>
      </div>
    </div>

    </>
  );
};