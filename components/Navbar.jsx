"use client"
import React, { useState, useEffect, useRef } from 'react'
import Image from "next/image"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Logo from "@/public/Logo.png"
import Logo2 from "@/public/Logo2.png"
import { gsap } from 'gsap'

const NavLinks = [
    {
        name: "Home",
        href: "/"
    },
    {
        name: "About",
        href: "/about"
    },
    {
        name: "Portfolio",
        href: "/portfolio"
    },
    {
        name: "Contact",
        href: "/contact"
    },
]

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const navRef = useRef(null);
    const mobileMenuRef = useRef(null);
    const pathname = usePathname();
    const prevPathnameRef = useRef(pathname);
    const [scrolled, setScrolled] = useState(false);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    }

    useEffect(() => {
        const handleScroll = () => {
            const offset = window.scrollY;
            if (offset > 50) { // Change logo after scrolling 50px
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        const handleResize = () => {
            if (window.innerWidth >= 768) setIsOpen(false);
        };
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    useEffect(() => {
        gsap.fromTo(navRef.current, { y: -100, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' });
    }, []);

    useEffect(() => {
        if (prevPathnameRef.current === pathname) return;

        const activeLink = navRef.current.querySelector(`a[href="${pathname}"]`);
        const prevActiveLink = navRef.current.querySelector(`a[href="${prevPathnameRef.current}"]`);

        // reset previous active styles
        if (prevActiveLink) {
            gsap.to(prevActiveLink.nextElementSibling, { opacity: 0, scale: 0.8, duration: 0.5, ease: "elastic.out(1, 0.75)" });
            gsap.to(prevActiveLink, { color: '#4b5563', duration: 0.3 });
        }

        // set new active styles
        if (activeLink) {
            gsap.to(activeLink.nextElementSibling, { opacity: 1, scale: 1, duration: 0.5, ease: "elastic.out(1, 0.75)" });
            gsap.to(activeLink, { color: '#2563eb', duration: 0.3 });
        }

        prevPathnameRef.current = pathname;
    }, [pathname]);

    useEffect(() => {
        if (isOpen) {
            gsap.to(mobileMenuRef.current, { x: 0, duration: 0.5, ease: 'power3.out' });
        } else {
            gsap.to(mobileMenuRef.current, { x: '100%', duration: 0.5, ease: 'power3.in' });
        }
    }, [isOpen]);

    return (
        <>
            
            <nav ref={navRef} className={`hidden md:flex fixed top-0 left-0 right-0 z-50 justify-between items-center pt-4 px-6 md:px-10 bg-transparent ${scrolled ? 'bg-white/20 backdrop-blur-3xl py-2 px-4 transition-all duration-500' : ''}`}>
               
                <div>
                    <Image
                        src={scrolled ? Logo2 : Logo}
                        alt='Logo'
                        width={scrolled ? 80 : 150}
                        height={90}
                        className='object-contain rounded-full'
                    />
                </div>

                {/* Desktop Links */}
                <div className='hidden md:block'>
                    <ul className={`flex gap-2 px-6 py-3 rounded-full shadow-md ${scrolled ? 'bg-none px-4 py-2 ' : ''}`}>
                        {NavLinks.map((item) => (
                            <li
                                key={item.href}
                                className="relative"
                                onMouseEnter={(e) => {
                                    if (pathname !== item.href) {
                                        gsap.to(e.currentTarget.querySelector('span'), { opacity: 1, scale: 1, duration: 0.5, ease: "elastic.out(1, 0.75)" });
                                        gsap.to(e.currentTarget.querySelector('a'), { color: '#2563eb', duration: 0.5 });
                                    }
                                }}
                                onMouseLeave={(e) => {
                                    if (pathname !== item.href) {
                                        gsap.to(e.currentTarget.querySelector('span'), { opacity: 0, scale: 0.8, duration: 0.5, ease: "elastic.out(1, 0.75)" });
                                        gsap.to(e.currentTarget.querySelector('a'), { color: '#4b5563', duration: 0.5 });
                                    }
                                }}
                            >
                                <Link
                                    href={item.href}
                                    className='relative z-10 block text-sm font-medium text-gray-800 hover:text-blue-600 px-4 py-2 rounded-full transition-colors duration-500'
                                >
                                    {item.name}
                                </Link>
                                <span className={`absolute inset-0 bg-blue-50 rounded-full ${pathname === item.href ? 'opacity-100 scale-100' : 'opacity-0 scale-0'}`} />
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* Mobile Bottom Pills Navbar */}
            <nav className='md:hidden fixed bottom-0 left-0 right-0 z-50 flex justify-center px-4 pb-4'>
                <ul className='flex gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg'>
                    {NavLinks.map((item) => (
                        <li key={item.href} className='relative'>
                            <Link
                                href={item.href}
                                className={`block text-xs font-semibold px-3 py-2 rounded-full transition-colors duration-300 ${pathname === item.href ? 'text-blue-600 bg-blue-50' : 'text-gray-700 hover:text-blue-600'}`}
                            >
                                {item.name}
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Mobile Menu Overlay (kept for hamburger if needed elsewhere) */}
            <div
                className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-sm transition-opacity duration-500 md:hidden ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={() => setIsOpen(false)}
                aria-hidden='true'
            />

            {/* Mobile Menu Panel (kept for hamburger if needed elsewhere) */}
            <div
                ref={mobileMenuRef}
                className={`fixed top-0 right-0 h-full w-72 bg-white shadow-2xl z-50 transform transition-transform duration-500 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
            >
                <div className='p-6 pt-24'>
                    <ul className='flex flex-col gap-4'>
                        {NavLinks.map((item) => (
                            <li key={item.href}>
                                <Link
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className='block text-lg font-medium text-gray-800 hover:text-blue-600 hover:bg-blue-50 px-4 py-3 rounded-lg transition-all'
                                >
                                    {item.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </>
    )
}

export default Navbar