import React from 'react'
import cars1 from "@/public/Rectangle 2.png";
import Image from 'next/image';
const Blogs = () => {
    const car = [
        {
            id: 1,
            img: cars1,
            name: "Is the 2024 Porsche Cayenne S a Good SUV? 4 Pros and 3 Cons"
        },
        {
            id: 1,
            img: cars1,
            name: "Is the 2024 Porsche Cayenne S a Good SUV? 4 Pros and 3 Cons"
        },
        {
            id: 1,
            img: cars1,
            name: "Is the 2024 Porsche Cayenne S a Good SUV? 4 Pros and 3 Cons"
        },
    ]
    return (
        <div className="bg-gray-200">
            <div className='max-w-7xl mx-auto px-6 md:px-8 py-24'>
                <h3 className='text-center text-2xl md:text-3xl font-light text-gray-700 mb-12'>Blogs</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {
                        car.map((c) => (
                            <div className="flex flex-col">
                                <Image src={c.img} className='object-cover h-full w-full' alt="car" />
                                <div className="bg-white p-4 rounded-2xl relative -mt-10 py-6">
                                    <p className='text-sm font-semibold leading-relaxed text-gray-600 py-6'>{c.name}</p>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>
        </div>
    )
}

export default Blogs