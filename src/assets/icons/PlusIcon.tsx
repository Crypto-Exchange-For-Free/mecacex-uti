import * as React from 'react';
import { IconProps } from './types';

export const PlusIcon: React.FC<IconProps> = props => {
    return (
        <svg
            {...props}
            width='14'
            height='15'
            viewBox='0 0 14 15'
            fill='none'
            xmlns='http://www.w3.org/2000/svg'
            cursor='pointer'
        >
            <path
                fillRule='evenodd'
                clip-rule='evenodd'
                d='M7.39453 2.13043C4.429 2.13043 2.02497 4.53447 2.02497 7.5C2.02497 10.4655 4.429 12.8696 7.39453 12.8696C10.3601 12.8696 12.7641 10.4655 12.7641 7.5C12.7641 4.53447 10.3601 2.13043 7.39453 2.13043ZM0.894531 7.5C0.894531 3.91015 3.80468 1 7.39453 1C10.9844 1 13.8945 3.91015 13.8945 7.5C13.8945 11.0899 10.9844 14 7.39453 14C3.80468 14 0.894531 11.0899 0.894531 7.5Z'
                fill='var(--primary-color)'
            />
            <path
                fillRule='evenodd'
                clip-rule='evenodd'
                d='M6.89453 10L6.89453 5L7.89453 5L7.89453 10L6.89453 10Z'
                fill='var(--primary-color)'
            />
            <path
                fillRule='evenodd'
                clip-rule='evenodd'
                d='M9.89453 7L4.89453 7L4.89453 8L9.89453 8L9.89453 7Z'
                fill='var(--primary-color)'
            />
        </svg>
    );
};
