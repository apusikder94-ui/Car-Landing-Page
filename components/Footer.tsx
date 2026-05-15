import { Copyright } from 'lucide-react'
import React from 'react'

const Footer = () => {
    return (
        <div className="bg-gray-100">
            <div className='max-w-7xl mx-auto px-6 md:px-8'>
                <div className="grid grid-cols-1 md:grid-cols-5 py-10 pt-16">
                    <div className="col-span-2 flex flex-col items-start space-y-6">
                        <h3 className='text-lg font-semibold'>Subscribe To The Newsletter</h3>
                        <input
                            type="text"
                            placeholder='Enter Your Email'
                            className='px-6 rounded-full bg-white w-80 py-4 text-sm'
                        />
                    </div>
                    <div className="flex flex-col items-start space-y-6">
                        <h3 className='text-lg font-semibold'>Buying & selling</h3>
                        <div className="text-sm space-y-4 font-light text-gray-600">
                            <p>Find a Car</p>
                            <p>Listing By City</p>
                            <p>Sell YOur Car</p>
                            <p>Compare Side By Side</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-start space-y-6">
                        <h3 className='text-lg font-semibold'>Resource</h3>
                        <div className="text-sm space-y-4 font-light text-gray-600">
                            <p>Blog</p>
                            <p>Guidesy</p>
                            <p>FAQ</p>
                            <p>Help Center</p>
                        </div>
                    </div>
                    <div className="flex flex-col items-start space-y-6">
                        <h3 className='text-lg font-semibold'>About</h3>
                        <div className="text-sm space-y-4 font-light text-gray-600">
                            <p>Company</p>
                            <p>Carrer</p>
                            <p>Contact</p>
                        </div>
                    </div>
                </div>
                <div className="border-t py-4 flex items-center justify-center">
                    <p className='flex items-center text-sm gap-3 text-gray-600'>  <Copyright /> 2026 Car Leadership</p>
                </div>
            </div>
        </div>
    )
}

export default Footer