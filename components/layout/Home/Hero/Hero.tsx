'use client';

import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Pagination, Autoplay } from "swiper/modules";

const Hero = () => {

  const slides = [
    {
      img: 'assets/images/hero1.jpg',
      alt: 'Hero Image 1'
    },
    {
      img: 'assets/images/hero2.jpg',
      alt: 'Hero Image 2'
    },
    {
      img: 'assets/images/hero3.jpg',
      alt: 'Hero Image 3'
    },
    {
      img: 'assets/images/hero4.jpg',
      alt: 'Hero Image 4'
    },
    {
      img: 'assets/images/hero5.jpg',
      alt: 'Hero Image 5'
    },
  ]
  return (
    <section className="w-full h-96">
      <Swiper
        loop={true}
        speed={800}
        autoplay={
          {
            delay: 3000,
            disableOnInteraction: false,
            
           }
          
        }
        pagination={{
          dynamicBullets: true,
        }}
         modules={[Pagination, Autoplay]}
        className="mySwiper"
      >

       {
          slides.map((item, index) => (
            <SwiperSlide key={index}>
              <img className='w-full max-h-[450px] opacity-70' src={item.img} alt={item.alt} />
            </SwiperSlide>
          ))
        }

      </Swiper>
    </section>
  );
};

export default Hero;