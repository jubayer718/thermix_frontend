import Hero from '@/components/layout/Home/Hero/Hero';
import Navbar from '@/components/layout/Navbar/Navbar';
import React from 'react';

const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <div>
      <Navbar />
      <Hero/>
      <main className='w-11/12 mx-auto'>
          {children}
    </main>
    </div>
  );
};

export default layout;