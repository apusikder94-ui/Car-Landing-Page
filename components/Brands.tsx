import React from "react";
import Image from "next/image";

import Component1 from "@/public/Component 1.png";
import Component2 from "@/public/Component 2.png";
import Component3 from "@/public/Component 4.png";
import Component4 from "@/public/Component 5.png";
import Component5 from "@/public/Component 7.png";
import Component6 from "@/public/Group 693.png";

const Brands = () => {
  const brandList = [
    { id: 1, img: Component1 },
    { id: 2, img: Component2 },
    { id: 3, img: Component3 },
    { id: 4, img: Component4 },
    { id: 5, img: Component5 },
    { id: 6, img: Component6 },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 md:px-8 py-20">
      
      {/* Title */}
      <h2 className="text-center text-2xl md:text-3xl font-light text-gray-700 mb-12">
        Trusted Brands
      </h2>

      {/* Brand Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 items-center justify-items-center">
        {brandList.map((brand) => (
          <div
            key={brand.id}
            className="w-full flex items-center justify-center"
          >
            <Image
              src={brand.img}
              alt={`brand-${brand.id}`}
              className="w-24 md:w-28 object-contain grayscale hover:grayscale-0 transition duration-300"
            />
          </div>
        ))}
      </div>

    </section>
  );
};

export default Brands;