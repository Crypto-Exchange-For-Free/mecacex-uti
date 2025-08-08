import * as React from 'react';

interface CloseIconProps {
  className?: string;
  onClick?: (e?: any) => void;
}

export const CloseModalIcon: React.FC<CloseIconProps> = (props: CloseIconProps) => {
  return (
    <svg
      onClick={props.onClick}
      width='25'
      height='25'
      viewBox='0 0 25 25'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
    >
      <rect x='0.735352' y='1.44403' width='23' height='23' rx='11.5' fill='#333545' />
      <rect x='0.735352' y='1.44403' width='23' height='23' rx='11.5' stroke='#333745' />
      <path
        d='M16.1767 8.94403L8.29492 16.944'
        stroke='#7E7E7E'
        stroke-width='1.5'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
      <path
        d='M8.29492 8.94403L16.1767 16.944'
        stroke='#7E7E7E'
        stroke-width='1.5'
        stroke-linecap='round'
        stroke-linejoin='round'
      />
    </svg>
  );
};
