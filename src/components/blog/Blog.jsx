import React from 'react'
import img from "../../assets/blog.png"

const Blogs = () => {
  return (
    <div>
        <div className="container">
            <div className='mt-[128px] text-[48px] text-[#282938] max-w-[949px] text-center m-auto'>
                <h3>A UX Case Study on Creating a Studious Environment for Students</h3>
                <p className='text-[16px] mt-4 mb-8'>Andrew Jonson Posted on 27th January 2021</p>
                <img src={img} alt="" />
                <p className='text-[16px] mt-12'>Apparently we had reached a great height in the atmosphere, for the sky was a dead black, and the stars had ceased to twinkle. By the same illusion which lifts the horizon of the sea to the level of the spectator on a hillside.</p>
                <p className='text-[#2405F2] text-[16px] mt-4'>Read more</p>
            </div>
        </div>
    </div>
  )
}

export default Blogs