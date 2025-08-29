import React from 'react'
import img from "../../assets/hero.png"

const Hero = () => {
  return (
    <section className="w-full bg-[#1C1E53]">
      <div className='container'>
        <div className='flex text-white items-center'>
        <div className='w-1/2'>
          <h3 className='text-[54px]' >Building stellar websites for early startups</h3>
          <p className='mt-[24px] text-[#ddd]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.</p>
          <div className=''>
          <button className='bg-[#FCD980] mt-[48px] py-4 px-[56px] text-black rounded-full'>View our work</button>
          <button className='py-4 px-[56px]'>View Pricing</button>
          </div>
        </div>
        <div className='w-1/2'>
          <img className='w-full' src={img} alt="" />
        </div>
        </div>
      </div>
    </section>
  )
}

export default Hero