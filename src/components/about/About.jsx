import React from 'react'
import img from "../../assets/about.png"

const Abouts = () => {
  return (
    <div>
        <div className="container">
            <div className='flex items-center mt-[128px]'>
                <div className='w-1/2'>
                    <b>About us</b>
                    <h3 className='text-[54px] text-[#282938] mt-2 font-bold'>Our designs solve problems</h3>
                    <p className='text-[#999] mt-[31px] max-w-[500px]'>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.</p>
                </div>
                <div className='w-1/2'>
                    <img src={img} alt="" />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Abouts