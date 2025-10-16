"use client"
import Title from '@/components/ui/Title'
import React from 'react'
import Portfolio from '@/components/ui/portfolio'


const page = () => {
  return (
    <>
    <Title title="Portfolio" />
    <div className="w-full h-[100vh] bg-[#f5f5f5]/20">
      <Portfolio />
    </div>

   </> 
  )
}

export default page