import React from 'react'
import { AnimatedTestimonials } from './AnimatedTestimonials'
import { cn } from "@/lib/utils";

const Testimonals = () => {
    const testimonials = [
        {
          quote:
            "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair.",
          name: "Charles Dickens",
          title: "A Tale of Two Cities",
          src: "/sr1.jpg",
        },
        {
          quote:
            "To be, or not to be, that is the question: Whether 'tis nobler in the mind to suffer The slings and arrows of outrageous fortune, Or to take Arms against a Sea of troubles, And by opposing end them: to die, to sleep no more; and by a sleep, to say we end.",
      name: "William Shakespeare",
      title: "Hamlet",
      src: "/sr2.jpg",
    },
    {
      quote: "All that we see or seem Is but a dream within a dream.",
      name: "Edgar Allan Poe",
      title: "A Dream Within a Dream",
      src: "/sr3.jpg",
    },
    {
      quote:
        "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
      name: "Jane Austen",
      title: "Pride and Prejudice",
      src: "/sr4.jpg",
    },
    {
      quote:
        "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.",
      name: "Herman Melville",
      title: "Moby-Dick",
      src: "/sr5.jpg",
    },
  ];
  return (
    <>
    <div className="w-full h-[100vh] bg-[#f5f5f5]/20">
      <p className="text-2xl font-medium text-center text-[#333] pt-12">Testimonals</p>
      <h1 className="text-4xl font-bold mt-2 text-center text-[#333]">Our Client Feedback</h1>
      <p className="text-center mt-4 text-[#666] text-lg">
        Our growth strategies. Worked for various brands across the globe.
      </p>



      <AnimatedTestimonials autoplay={true}  testimonials={testimonials} />
    </div>
    </>
  );
};
export default Testimonals