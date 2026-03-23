"use client";
import { NAV_LINKS } from '@/components/constant/constant'
import Logo from '@/components/Helper/logo'
import Link  from 'next/link'
import React, { useEffect, useState} from 'react'
import { HiBars3BottomRight } from 'react-icons/hi2'

type Props = {
    openNav: () => void;
}
const Nav = ({ openNav }: Props) => {
    const [navBg, setNavBg] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY >= 90) {
                setNavBg(true);
            } else {
                setNavBg(false);
            }
        }
        window.addEventListener('scroll', handleScroll);
        return () => {
            window.removeEventListener('scroll', handleScroll);
        }
        
    }, [])
  return (
    <div className="transition-all duration-200 h-[12vh] z-100 fixed w-full">
        <div className="flex items-center justify-between h-full w-[90%] xl:w-[80%] mx-auto">
            { /* Logo */ }
            <Logo />
            { /* Links */ }
            <div className="hidden lg:flex items-center space-x-10">
                {NAV_LINKS.map((link) => {
                    return <Link key={link.id} href={link.url} className="text-black hover:text-red-600 font-medium transition-colors duration-200">
                        <p>
                            {link.label}
                        </p>
                    </Link>
                })}
            </div>
            { /* Button */ }
            <div className="flex items-center space-x-4">
                { /* Get Started Button */ }
                <button className='px-6 py-3 rounded-full cursor-pointer font-semibold text-sm bg-red-600 hover:bg-red-800 text-white transition-all duration-200'>Get Started for Free</button> 
                { /* Burger Button */ }
                <HiBars3BottomRight onClick={openNav}  className='lg:hidden w-8 h-8 cursor-pointer text-black' />
            </div>  
        </div>
    </div>
  )
}

export default Nav