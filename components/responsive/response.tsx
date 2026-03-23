
import Link from 'next/link'
import React from 'react'
import { HiBars3BottomRight} from 'react-icons/hi2'

const Response = () => {
  return (
    <div className='h-[10vh] border-b fixed border-gray-200 w-full z-100 transition-all duration-200'>
        <div className='flex items-center justify-between mx-auto w-[90%] xl:w-[80%] h-full'>
        <div>Logo</div>
        <div>
            <div className='hidden md:block'>
                <div className='flex items-center space-x-4'>
                    <Link href="/" className='font-medium text-black hover:text-red-600 transition-colors duration-200'>Home</Link>
                    <Link href="/services" className='font-medium text-black hover:text-red-600 transition-colors duration-200'>Services</Link>
                    <Link href="/about" className='font-medium text-black hover:text-red-600 transition-colors duration-200'>About</Link>
                    <Link href="/contact" className='font-medium text-black hover:text-red-600 transition-colors duration-200'>Contact</Link>
                    <Link href="/careers" className='font-medium text-black hover:text-red-600 transition-colors duration-200'>Careers</Link>
                </div>
            </div>
        </div>
        <div>
            <button className='hidden md:rounded-md md:hover:bg-blue-600 md:block px-4 py-2 bg-blue-500 text-white cursor-pointer'>Get Started</button>
            <HiBars3BottomRight className='md:hidden w-8 h-8 cursor-pointer text-black' />
        </div>
        </div>
    </div>
  )
}

export default Response