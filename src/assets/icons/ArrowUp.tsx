import React from 'react';

const ArrowUp = ({ onClick }: React.SVGProps<SVGSVGElement>) => {
    return (
        <svg
            width='12'
            height='7'
            viewBox='0 0 12 7'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M11 6L6 0.999999L1 6'
                stroke='#3ACC8A'
                stroke-width='1.5'
                strokeMiterlimit='10'
                stroke-linecap='round'
                stroke-linejoin='round'
            />
        </svg>
    );
};

export default ArrowUp;
