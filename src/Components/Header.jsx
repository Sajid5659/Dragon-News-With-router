import React from 'react';
import logo from '../assets/logo.png';
import dayjs from 'dayjs';

const Header = () => {
    return (
        <div className='flex justify-center flex-col items-center gap-3 mt-10'>
            <img className='w-[400px]' src={logo} alt="" />
            <p className='text-accent'>Journalism Without fear or favour</p>
            <p className='font-semibold text-accent'>{dayjs().format("dddd, MMMM D, YYYY")}</p>
        </div>
    );
};

export default Header;