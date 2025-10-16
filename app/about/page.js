"use client"
import About from '@/components/ui/about'
import Slider from '@/components/ui/slider'
import Why from '@/components/ui/why'
import React from 'react'


const Page = () => {
  return (
    <section className="w-full mt-[100px] h-[100vh] bg-[#f5f5f5]/20">
     <About />
     <Why />
     <Slider />
    </section>
  )
}

export default Page
