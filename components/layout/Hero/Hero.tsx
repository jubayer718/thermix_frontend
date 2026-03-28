'use client';

import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './styles.css';

// import required modules
import { Pagination } from "swiper/modules";

const Hero = () => {

  return (
    <div className="w-full h-96">
      <Swiper
       pagination={{
          dynamicBullets: true,
        }}
        modules={[Pagination]}
        className="mySwiper"
      >

        <SwiperSlide><img className='w-full max-h-[450px]' src="assets/images/hero1.jpg" alt="Hero Image 1" /></SwiperSlide>
        <SwiperSlide><img className='w-full max-h-[450px] ' src="assets/images/hero2.jpg" alt="Hero Image 2" /></SwiperSlide>
        <SwiperSlide><img className='w-full max-h-[450px] ' src="assets/images/hero3.jpg" alt="Hero Image 3" /></SwiperSlide> 
        <SwiperSlide><img className='w-full max-h-[450px] ' src="assets/images/hero4.jpg" alt="Hero Image 4" /></SwiperSlide> 
        <SwiperSlide><img className='w-full max-h-[450px] ' src="assets/images/hero5.jpg" alt="Hero Image 5" /></SwiperSlide> 
        
    </Swiper>
    </div>
  );
};

export default Hero;