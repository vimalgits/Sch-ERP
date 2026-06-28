"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Companies = () => {
    const SchoolPartners = [
        { imgSrc: "https://upload.wikimedia.org/wikipedia/en/thumb/1/11/CBSE_logo.png/220px-CBSE_logo.png", name: "CBSE" },
        { imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/British_Council_logo.svg/2560px-British_Council_logo.svg.png", name: "British Council" },
        { imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ad/UNESCO_logo.svg/1200px-UNESCO_logo.svg.png", name: "UNESCO" },
        { imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/1024px-Microsoft_logo.svg.png", name: "Microsoft" },
    ];

    const settings = {
        dots: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        arrows: false,
        autoplay: true,
        speed: 3000,
        autoplaySpeed: 0,
        cssEase: "linear",
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 700, settings: { slidesToShow: 2 } },
            { breakpoint: 500, settings: { slidesToShow: 1 } }
        ]
    };

    return (
        <section className='text-center bg-white py-14'>
            <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">
                <h2 className="text-midnight_text text-2xl font-semibold mb-10">
                    Our Accreditations & Educational Partners
                </h2>
                
                <div className="py-10 border-y border-gray-100">
                    <Slider {...settings}>
                        {SchoolPartners.map((item, i) => (
                            <div key={i} className="outline-none">
                                <div className="flex justify-center items-center h-24 w-full">
                                    <img 
                                        src={item.imgSrc} 
                                        alt={item.name} 
                                        className="h-16 w-auto object-contain mx-auto transition-all duration-300 filter grayscale hover:grayscale-0"
                                        onError={(e) => {
                                            // Fallback if image fails to load
                                            e.currentTarget.src = "https://via.placeholder.com/150?text=Partner+Logo";
                                        }}
                                    />
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    );
}

export default Companies;