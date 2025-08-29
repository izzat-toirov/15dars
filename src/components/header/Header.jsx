import React from 'react'
import img from "../../assets/Logo.svg"
import { Link } from 'react-router-dom'

const Header = () => {
  return (
    <header className='bg-[#1C1E53] w-full" py-[33px]'>
        <div className="container flex justify-between">
                <img src={img} alt="" className=""/>
                <nav className="flex gap-6 text-white font-medium">
                    <ul className='flex gap-10'>
                      <li>
                      <Link to="/" className="hover:text-gray-300">Home</Link>
                      </li>
                      <li><Link to="/about" className="hover:text-gray-300">About</Link></li>
                      <li><Link to="/prising" className="hover:text-gray-300">Prising</Link></li>
                      <li><Link to="/work" className="hover:text-gray-300">Work</Link></li>
                      <li><Link to="/blog" className="hover:text-gray-300">Blog</Link></li>
                      <li><Link to="/contact" className="hover:text-gray-300 border py-4 px-12 rounded-full">Contact us</Link></li>
                    </ul>
            </nav>
        </div>
    </header>
  )
}

export default Header