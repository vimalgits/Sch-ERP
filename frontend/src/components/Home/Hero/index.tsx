"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { Icon } from "@iconify/react/dist/iconify.js";
import { getImagePrefix } from '@/utils/util';

const Hero = () => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const posters = [
        {
            src: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=1000",
            heading: "Empowering Future Leaders",
            subheading: "Nurturing creativity and critical thinking in every student."
        },
        {
            src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1000",
            heading: "Excellence in Sports",
            subheading: "State-of-the-art facilities for holistic physical development."
        },
        {
            src: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1000",
            heading: "Innovative Learning",
            subheading: "Hands-on experience with modern technology and expert guidance."
        }
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % posters.length);
        }, 3000);
        return () => clearInterval(timer);
    }, [posters.length]);

    const goToSlide = (index: any) => {
        setCurrentIndex(index);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex === 0 ? posters.length - 1 : prevIndex - 1));
    };

    const nextSlide = () => {
        setCurrentIndex((prevIndex) => (prevIndex + 1) % posters.length);
    };

    return (
        <section id="home-section" className='bg-slateGray'>
            <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4 pt-20">
                
                {/* Full-width Slider Section */}
                <div id="default-carousel" className="relative w-full mb-10">
                    <div className="relative h-56 overflow-hidden rounded-2xl md:h-96">
                        {posters.map((item, index) => (
                            <div 
                                key={index} 
                                className={`duration-700 ease-in-out absolute inset-0 transition-opacity ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                            >
                                <img 
                                    src={item.src} 
                                    className="absolute block w-full h-full object-cover -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2" 
                                    alt={item.heading} 
                                />
                                <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center p-6">
                                    <h2 className="text-white text-2xl md:text-4xl font-bold mb-2">{item.heading}</h2>
                                    <p className="text-white/90 text-sm md:text-lg">{item.subheading}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Indicators */}
                    <div className="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3">
                        {posters.map((_, index) => (
                            <button 
                                key={index}
                                type="button" 
                                onClick={() => goToSlide(index)}
                                className={`w-3 h-3 rounded-full ${currentIndex === index ? 'bg-white' : 'bg-white/50'}`} 
                            ></button>
                        ))}
                    </div>
                    
                    {/* Controls */}
                    <button onClick={prevSlide} type="button" className="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m15 19-7-7 7-7"/></svg>
                        </span>
                    </button>
                    <button onClick={nextSlide} type="button" className="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none">
                        <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 group-hover:bg-white/50">
                            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m9 5 7 7-7 7"/></svg>
                        </span>
                    </button>
                </div>

                {/* Original Grid Layout */}
                <div className='grid grid-cols-1 lg:grid-cols-12 space-x-1 items-center pb-20'>
                    <div className='col-span-6 flex flex-col gap-8 '>
                        <div className='flex gap-2 mx-auto lg:mx-0'>
                            <Icon
                                icon="solar:verified-check-bold"
                                className="text-success text-xl inline-block me-2"
                            />
                            <p className='text-success text-sm font-semibold text-center lg:text-start'>Admissions open for 2026-27</p>
                        </div>
                        <h1 className='text-midnight_text text-4xl sm:text-5xl font-semibold pt-5 lg:pt-0'>Your child's journey to excellence starts here.</h1>
                        <h3 className='text-black/70 text-lg pt-5 lg:pt-0'>Join a vibrant community dedicated to academic success and personal growth.</h3>
                        <div className="relative rounded-full pt-5 lg:pt-0">
                            <input type="Email address" name="q" className="py-6 lg:py-8 pl-8 pr-20 text-lg w-full text-black rounded-full focus:outline-none shadow-input-shadow" placeholder="search for programs..." autoComplete="off" />
                            <button className="bg-secondary p-5 rounded-full absolute right-2 top-2 ">
                                <Icon
                                    icon="solar:magnifer-linear"
                                    className="text-white text-4xl inline-block"
                                />
                            </button>
                        </div>
                        <div className='flex items-center justify-between pt-10 lg:pt-4'>
                            <div className='flex gap-2'>
                                <Image src={`${getImagePrefix()}images/banner/check-circle.svg`} alt="check-image" width={30} height={30} className='smallImage' />
                                <p className='text-sm sm:text-lg font-normal text-black'>Holistic</p>
                            </div>
                            <div className='flex gap-2'>
                                <Image src={`${getImagePrefix()}images/banner/check-circle.svg`} alt="check-image" width={30} height={30} className='smallImage' />
                                <p className='text-sm sm:text-lg font-normal text-black'>Safe Campus</p>
                            </div>
                            <div className='flex gap-2'>
                                <Image src={`${getImagePrefix()}images/banner/check-circle.svg`} alt="check-image" width={30} height={30} className='smallImage' />
                                <p className='text-sm sm:text-lg font-normal text-black'>Community</p>
                            </div>
                        </div>

                    </div>
                    <div className='col-span-6 flex justify-center'>
                        <Image src={`${getImagePrefix()}images/banner/mahila.png`} alt="nothing" width={1000} height={805} />
                    </div>
                </div>

            </div>
        </section >
    );
}

export default Hero;