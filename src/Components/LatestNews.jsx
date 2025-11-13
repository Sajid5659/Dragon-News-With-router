import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-3 bg-base-200 p-3'>
            <p className='text-base-100 bg-secondary px-3 py-2'>Latest</p>
            <Marquee className='gap-5' pauseOnHover={true} speed={60}>
                <p className='font-bold'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusamus, laudantium.</p>
                <p className='font-bold'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Accusamus, laudantium.</p>
            </Marquee>
        </div>
    );
};

export default LatestNews;