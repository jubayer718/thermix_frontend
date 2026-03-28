import Navbar from '@/components/layout/Navbar/Navbar';
import React from 'react';

const layout = ({children}: {children: React.ReactNode}) => {
  return (
    <div>
      <Navbar />
      <main className='w-11/12 mx-auto'>
          {children}
    </main>
    </div>
  );
};

export default layout;