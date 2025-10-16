import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 w-full">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <h3 className="text-lg font-semibold">Clixhora</h3>
            <p className="text-sm text-gray-400">© 2024 All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <a href="/privacy" className="text-sm hover:text-gray-300 transition">Privacy Policy</a>
            <a href="/terms" className="text-sm hover:text-gray-300 transition">Terms of Service</a>
            <a href="/contact" className="text-sm hover:text-gray-300 transition">Contact Us</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
