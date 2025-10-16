import React from 'react';
import Image from 'next/image';
import Title from './Title';



const services = [
  {
    title: "Digital Marketing",
    icon: "/assets/sm.png",
    description: "We provide top-notch digital marketing services to help your business grow and reach a wider audience.",
    cta: "Get Started",
  },
  {
    title: "Google Ads",
    icon: "/assets/g.png",
    description: "Our Google Ads experts will create and manage effective campaigns to drive targeted traffic to your website.",
    cta: "Start Campaign",
  },
  {
    title: "Website Development",
    icon: "/assets/wb.png",
    description: "We build modern, responsive, and user-friendly websites tailored to your specific needs and goals.",
    cta: "Build My Site",
  },
];

const Service = () => {
  return (
    <div className="bg-gray-100 dark:bg-gray-800 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Title title="Our Best Solution"  subtitle="WHAT WE OFFER" description="Want to reach more customers and make more money? Our SEO and digital marketing strategies will put your product or service in the spotlight. We are expert seo company in bengaluru." />
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div key={service.title} className="bg-white dark:bg-gray-900 rounded-lg shadow-lg p-6 flex flex-col">
              <Image src={service.icon} alt={service.title} width={48} height={48} className="inline-block" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mt-4">{service.title}</h3>
              <p className="mt-4 text-gray-600 dark:text-gray-300 flex-1">{service.description}</p>
              <button className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded transition">
                {service.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Service;