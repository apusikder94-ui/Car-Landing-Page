import About from '@/components/About'
import Blogs from '@/components/Blogs'
import Brands from '@/components/Brands'
import Explore from '@/components/Explore'
import Footer from '@/components/Footer'
import Hero from '@/components/Hero'
import Navbar from '@/components/Navbar'
import Services from '@/components/Services'
import Testimonial from '@/components/Testimonial'
import React from 'react'

const page = () => {
  return (
    <div className='bg-[#F8F8F8]'>
      <Navbar />
      <Hero />
      <Brands />
      <Explore />
      <Services />
      <About />
      <Testimonial />
      <Blogs />
      <Footer/>
    </div>
  )
}

export default page