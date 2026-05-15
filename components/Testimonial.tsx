import React from 'react'
import user1 from "@/public/Rectangle 4214.png"
import Image from 'next/image'
const Testimonial = () => {
    const review = [
        {
            id: 1,
            img: user1,
            name: "Órlaith Parastu",
            suberDesc: "Bought Tesla Model 3 ",
            desc: "The listing was hot (more than 170 bids). Everything worked well. We appreciated a simple process.Listing page, chat with a seller, the auction, escrow service – everything was great and we didn’t need anything on top."
        },
        {
            id: 2,
            img: user1,
            name: "Órlaith Parastu",
            suberDesc: "Bought Tesla Model 3 ",
            desc: "The listing was hot (more than 170 bids). Everything worked well. We appreciated a simple process.Listing page, chat with a seller, the auction, escrow service – everything was great and we didn’t need anything on top."
        },
        {
            id: 3,
            img: user1,
            name: "Órlaith Parastu",
            suberDesc: "Bought Tesla Model 3 ",
            desc: "The listing was hot (more than 170 bids). Everything worked well. We appreciated a simple process.Listing page, chat with a seller, the auction, escrow service – everything was great and we didn’t need anything on top."
        },
    ]
    return (
        <div className='max-w-7xl mx-auto px-6 md:px-8 py-24'>
            <div className="mb-16">
                <h3 className='text-center text-2xl md:text-3xl font-light text-gray-700 mb-12'>Our Coustomer feedback</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {
                    review.map((r) => (
                        <div className=" border rounded-2xl p-5 space-y-5">
                            <div className="flex items-center gap-3">
                                <Image
                                    className='h-14 w-14 object-contain'
                                    src={r.img}
                                    alt="img
                                " />
                                <div className="flex flex-col">
                                    <p className='text-sm font-semibold'>{r.name}</p>
                                    <p className='text-sm font-light text-gray-500'>{r.suberDesc}</p>
                                </div>
                            </div>
                                         <p className='text-sm leading-relaxed text-gray-600 group-hover:text-white'>{r.desc}</p>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Testimonial