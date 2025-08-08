import React from 'react';

export function SearchIcon({ className, style }: React.SVGProps<SVGSVGElement>) {
    return (
        <svg
            width='19'
            height='18'
            viewBox='0 0 19 18'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            className={className}
            style={style}
        >
            <path
                d='M17.5 17L12.8107 12.31'
                stroke='#656B7E'
                stroke-width='1.53846'
                strokeMiterlimit='10'
            />
            <path
                d='M8.12067 14.2413C11.7773 14.2413 14.7413 11.2773 14.7413 7.62067C14.7413 3.964 11.7773 1 8.12067 1C4.464 1 1.5 3.964 1.5 7.62067C1.5 11.2773 4.464 14.2413 8.12067 14.2413Z'
                stroke='#656B7E'
                stroke-width='1.53846'
                strokeMiterlimit='10'
                stroke-linecap='square'
            />
        </svg>
    );
}
