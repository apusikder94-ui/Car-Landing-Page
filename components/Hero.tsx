import Image from "next/image";
import React from "react";
import Audi from "@/public/Audi.png";
import carImg from "@/public/Car-PNG-Photos 1.png";
import { ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative h-screen overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 h-full relative flex items-center">
        
        {/* Background Car */}
        <div className="absolute inset-0 flex items-center justify-center -z-10">
          <Image src={Audi} alt="Audi background" className="object-contain w-full max-w-4xl" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full items-center">
          
          {/* Left Content */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold leading-tight">
              Find Your Dream <br />
              <span className="text-red-600">Car</span>
            </h1>

            <button className="bg-black text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-800 transition">
              Order Now
            </button>
          </div>

          {/* Right Image */}
          <div className="relative w-full h-75 md:h-105">
            <Image
              src={carImg}
              alt="car"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Search Bar */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full px-6">
          <div className="bg-white shadow-lg rounded-full max-w-4xl mx-auto grid grid-cols-3 gap-4 px-6 py-4">
            
            {/* Item */}
            <div className="text-center">
              <p className="flex items-center justify-center text-xs text-gray-500 gap-1">
                New/Used <ChevronDown size={16} />
              </p>
              <p className="font-medium text-sm">New & Used</p>
            </div>

            <div className="text-center border-x">
              <p className="flex items-center justify-center text-xs text-gray-500 gap-1">
                Make <ChevronDown size={16} />
              </p>
              <p className="font-medium text-sm">INFINITI</p>
            </div>

            <div className="text-center">
              <p className="flex items-center justify-center text-xs text-gray-500 gap-1">
                Model <ChevronDown size={16} />
              </p>
              <p className="font-medium text-sm">All Models</p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;