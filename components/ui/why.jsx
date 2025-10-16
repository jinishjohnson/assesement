import React from 'react'
import Title from './Title';

const reasons = [
  {
    title: "Expertise",
    description: "We have years of experience in the industry, helping clients achieve their business goals."
  },
  {
    title: "Innovation",
    description: "We stay ahead of the curve, using the latest technologies to deliver cutting-edge solutions."
  },
  {
    title: "Customer Focus",
    description: "We prioritize our clients' needs and work closely with them to deliver results that exceed expectations."
  },
  {
    title: "Integrity",
    description: "We conduct our business with the highest standards of integrity and transparency."
  },
  {
    title: "Teamwork",
    description: "We work closely with our clients to understand their needs and deliver solutions that meet their requirements."
  },
  {
    title: "Results",
    description: "We measure our success by the results we achieve for our clients."
  }
];

const Why = () => {
  return (
    <section className="w-full mt-[100px] sm:mt-[200px] h-[100vh] bg-[#f5f5f5]/20">
      <Title 
        title="Why Choose Us" 
        subtitle="WHY WE ARE BEST" 
        description="We are a team of passionate developers and designers who love to build beautiful and functional web applications. Our mission is to help businesses and individuals bring their ideas to life." 
      />
      <div className=" mx-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {reasons.map((reason, index) => (
          <div
            key={index}
            className="bg-white dark:bg-neutral-900 p-6 rounded-lg shadow-md transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl hover:bg-gray-50 dark:hover:bg-neutral-800 cursor-pointer"
          >
            <h3 className="text-xl font-bold text-black dark:text-white">
              {reason.title}
            </h3>
            <p className="text-sm text-gray-500 dark:text-neutral-500">
              {reason.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Why;
