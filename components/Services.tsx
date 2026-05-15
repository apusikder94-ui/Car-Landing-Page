import { Car } from 'lucide-react'
import React from 'react'

const Services = () => {
    const carSer = [
        {
            id: 1,
            icon: Car,
            title: "Top Buy & sell Car",
            desc: "we Provide many of the best servises for you  and you will get the best benefits here "
        },
        {
            id: 1,
            icon: Car,
            title: "Top Buy & sell Car",
            desc: "we Provide many of the best servises for you  and you will get the best benefits here "
        },
        {
            id: 1,
            icon: Car,
            title: "Top Buy & sell Car",
            desc: "we Provide many of the best servises for you  and you will get the best benefits here "
        },
    ]
    return (
        <div className='max-w-7xl mx-auto px-6 md:px-8 py-24'>
            <div className="flex flex-col items-center space-y-3 mb-16">
                <h3 className='text-center text-2xl md:text-3xl font-light text-gray-700'> Our Seices</h3>
                <p className='text-lg text-gray-500 max-w-lg text-center leading-relaxed'>We Provided MAny Of The Best Sercises For You And You Will Fet The Best Benefits Here</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {
                    carSer.map((c) => (
                        <div className="border rounded-2xl p-6 space-y-4 hover:-translate-y-3 transform duration-300 hover:bg-blue-500 transition group">
                            <div className="bg-blue-500 rounded-full h-14 w-14 flex items-center justify-center group-hover:bg-white">
                                <c.icon className='text-6xl text-white group-hover:text-blue-500'/>
                            </div>
                            <p className='text-gray-900  font-semibold text-lg leading-tight group-hover:text-white'>{c.title}</p>
                            <p className='text-sm leading-relaxed text-gray-600 group-hover:text-white'>{c.desc}</p>
                        </div>
                    ))
                }

            </div>
        </div>
    )
}

export default Services