import React from 'react';
interface Props {
    onClick?: any;
}
const EyeShowIcon = ({ onClick }: Props) => {
    return (
        <svg
            onClick={onClick}
            width='19'
            height='13'
            viewBox='0 0 19 13'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
        >
            <path
                d='M9.57143 0.5C5.0192 0.5 2.44057 3.9538 1.46119 5.62057C1.23855 5.99947 1.12724 6.18892 1.13915 6.48262C1.15106 6.77632 1.28113 6.96151 1.54127 7.3319C2.6985 8.97953 5.63204 12.5 9.57143 12.5C13.5108 12.5 16.4444 8.97953 17.6016 7.3319C17.8617 6.96151 17.9918 6.77632 18.0037 6.48262C18.0156 6.18892 17.9043 5.99947 17.6817 5.62057C16.7023 3.95379 14.1237 0.5 9.57143 0.5Z'
                stroke='#677185'
            />
            <circle cx='9.57143' cy='6.50014' r='2.57143' stroke='#677185' />
        </svg>
    );
};

export default EyeShowIcon;
