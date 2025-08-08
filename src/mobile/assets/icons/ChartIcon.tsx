import React from 'react';

interface ChartProps extends React.SVGProps<SVGSVGElement> {
  active?: boolean;
}

const ChartIcon = ({ active, ...props }: ChartProps) => {
  const color = active ? 'var(--primary-color)' : 'white';

  return (
    <svg
      width='13'
      height='19'
      viewBox='0 0 13 19'
      fill='none'
      xmlns='http://www.w3.org/2000/svg'
      {...props}
    >
      <rect x='0.5' y='3.60294' width='5.82353' height='11.7941' stroke={color} />
      <rect x='2.88892' y='15' width='1' height='4' fill={color} />
      <path d='M2.88892 0H3.88892V4H2.88892V0Z' fill={color} />
      <rect x='8.08179' y='5.02451' width='4.30719' height='8.95098' stroke={color} />
      <rect x='9.88892' y='14' width='1' height='3' fill={color} />
      <rect x='9.88892' y='2' width='1' height='3' fill={color} />
    </svg>
  );
};

export default ChartIcon;
