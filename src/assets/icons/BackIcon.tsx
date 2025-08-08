
import React from 'react';

const BackIcon = ({ onClick }: React.SVGProps<SVGSVGElement>) => {
    return (
        <svg
            onClick={onClick}
            width='24'
            height='24'
            viewBox='0 0 24 24'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M3.53809 12L21.9996 12'
                stroke='#677185'
                stroke-width='1.5'
                stroke-linejoin='round'
            />
            <path
                d='M8.1543 18C5.75107 15.6569 4.40368 14.3431 2.00046 12L8.1543 6'
                stroke='#677185'
                stroke-width='1.5'
                stroke-linejoin='round'
            />
        </svg>
    );
};

export default BackIcon;
