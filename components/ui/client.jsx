import React from 'react'
import CountUp from 'react-countup';

const client = () => {
  return (
    <section id="client">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 sm:px-8 md:px-12 pt-8">
        <div className="bg-white flex flex-col items-center justify-center rounded-lg shadow p-4">
          <p className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-[#333]">
            Happy Clients
          </p>
          <div className="flex items-baseline">
            <CountUp className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-red-600" delay={0.10} end={100} />
            <span className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-[#333]">+</span>
          </div>
        </div>
        <div className="bg-white flex flex-col items-center justify-center rounded-lg shadow p-4">
          <p className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-[#333]">
            Projects
          </p>
          <div className="flex items-baseline">
            <CountUp className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-red-600" delay={0.10} end={1002} />
            <span className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-[#333]">+</span>
          </div>
        </div>
        <div className="bg-white flex flex-col items-center justify-center rounded-lg shadow p-4">
          <p className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-[#333]">
            Year
          </p>
          <div className="flex items-baseline">
            <CountUp className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-red-600" delay={0.10} end={10} />
            <span className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-[#333]">+</span>
          </div>
        </div>
        <div className="bg-white flex flex-col items-center justify-center rounded-lg shadow p-4">
          <p className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-[#333]">
            Happy Clients
          </p>
          <div className="flex items-baseline">
            <CountUp className="text-2xl sm:text-3xl lg:text-4xl font-bold text-center text-red-600" delay={0.10} end={100} />
            <span className="text-lg sm:text-xl lg:text-2xl font-bold text-center text-[#333]">+</span>
          </div>
        </div>
      </div>
      <div className="bg-white mt-20 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-center  p-4">
        <p className="text-4xl mb-12 sm:text-xl lg:text-4xl md:text-5xl font-bold text-center text-[#333]">
          Client
        </p>
      </div>
    </section>
  )
}

export default client