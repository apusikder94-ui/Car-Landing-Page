import Image from "next/image";
import React from "react";
import CarImg from "@/public/Rectangle 4217.png";
import { Button } from "./ui/button";
import { ArrowRight } from "lucide-react";

const About = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 py-20">
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-center">

        {/* Image Section */}
        <div className="md:col-span-2 relative w-full h-75 sm:h-100 md:h-125">
          <Image
            src={CarImg}
            alt="car"
            fill
            className="object-cover rounded-2xl md:rounded-r-3xl"
            priority
          />
        </div>

        {/* Content Section */}
        <div className="bg-white shadow-lg rounded-2xl p-6 sm:p-10 md:p-12 space-y-6 md:-ml-20 z-10">

          <h3 className="text-2xl md:text-3xl font-semibold text-gray-800">
            EVs For Everyone
          </h3>

          <p className="text-gray-600 text-sm leading-relaxed">
            We provide many of the best services for you and you will get the
            best benefits here with premium electric vehicles and modern design.
          </p>

          <Button className="rounded-full px-6 py-5 flex items-center gap-2">
            Read More <ArrowRight size={18} />
          </Button>

        </div>

      </div>
    </section>
  );
};

export default About;