import Image from "next/image";
import React from "react";

import carsImg1 from "@/public/Car-PNG-Photos 1.png";


const Explore = () => {

  const car = [
    {
      id: 1,
      name: "Tesla Model 3",
      img: carsImg1,
      status: "Used",
      model_Year: 2024,
      model: "LC76",
      fuel: "Petrol",
      price: 36000,
    },
    {
      id: 2,
      name: "BMW M4",
      img: carsImg1,
      status: "New",
      model_Year: 2025,
      model: "M4",
      fuel: "Hybrid",
      price: 52000,
    },
    {
      id: 3,
      name: "Toyota Supra",
      img: carsImg1,
      status: "Used",
      model_Year: 2023,
      model: "Supra",
      fuel: "Petrol",
      price: 41000,
    },
  ];

  return (
    <div className="bg-gray-100 py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8">

        {/* heading */}
        <div className="flex items-center justify-center mb-16">
          <div className="text-center">
            <p className="text-blue-600 font-medium uppercase tracking-[4px] mb-3">
              Premium Cars
            </p>

            <h3 className="text-center text-2xl md:text-3xl font-light text-gray-700 mb-12">
              Explore Our Cars
            </h3>
          </div>
        </div>

        {/* cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {car.map((item) => (
            <div
              key={item.id}
              className="group bg-white rounded-[30px] overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3"
            >

              {/* image section */}
              <div className=" bg-blue-100  p-8 overflow-hidden">
                <Image
                  src={item.img}
                  alt={item.name}
                  className="w-full h-55 object-contain group-hover:scale-110 transition-all duration-700"
                />
              </div>

              {/* content */}
              <div className="p-7">

                {/* top */}
                <div className="flex items-center justify-between mb-4">
                  <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-xs font-light">
                    {item.status}
                  </span>

                  <h4 className="text-xl font-bold text-gray-900">
                    ${item.price.toLocaleString()}
                  </h4>
                </div>

                {/* title */}
                <h2 className="text-xl font-semibold text-gray-900 mb-6 group-hover:text-blue-600 transition-all duration-300">
                  {item.name}
                </h2>

                {/* info */}
                <div className="grid grid-cols-3 gap-4 text-center border-t border-gray-200 pt-5">

                  <div>
                    <p className="text-gray-400 text-sm">Year</p>
                    <h5 className="font-semibold text-gray-900 text-sm">
                      {item.model_Year}
                    </h5>
                  </div>

                  <div>
                    <p className="text-gray-400 text-xs">Model</p>
                    <h5 className="font-semibold text-gray-900 text-sm">
                      {item.model}
                    </h5>
                  </div>

                  <div>
                    <p className="text-gray-400 text-xs">Fuel</p>
                    <h5 className="font-semibold text-gray-900 text-sm">
                      {item.fuel}
                    </h5>
                  </div>

                </div>

                {/* button */}
                <button className="text-sm w-full mt-4 bg-black text-white py-2 rounded-2xl hover:bg-blue-600 transition-all duration-300 cursor-pointer">
                  View Details
                </button>

              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default Explore;