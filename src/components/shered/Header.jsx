import React from 'react';
import logo from '@/assets/logo.png'
import Image from 'next/image';
import { format } from 'date-fns';

const Header = () => {
    return (
        <div className='py-10'>
            <div className='container mx-auto space-y-3 text-center'>
                <Image src={logo} width={300} height={200} alt='The Dragon News' className='mx-auto'></Image>
                <h2 className='text-xl text-[#706F6F]'>Journalism Without Fear or Favour</h2>
                <h2 className='text-xl'>{format(new Date(), "EEE, MMM dd, yyy")}</h2>
            </div>
        </div>
    );
};

export default Header;