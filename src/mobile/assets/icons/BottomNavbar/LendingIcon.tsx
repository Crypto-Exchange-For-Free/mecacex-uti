import { CopyrightCircleFilled } from '@ant-design/icons';
import React from 'react';

interface IconProps {
	className?: string;
	active?: boolean;
}

export const LendingIcon: React.FC<IconProps> = ({ className, active }) => {
	const colorPrimary = active ? 'var(--green)' : '#868E9B';
	const colorSecondary = active ? '#fff' : '#677185';

	return (
		<svg width="24" height="21" viewBox="0 0 24 21" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
            stroke={colorPrimary}
            d="M13.906 6.76487C15.8132 8.08103 18.2917 11.2502 18.2917 14.1053C18.2917 17.0015 15.1588 19.3485 11.9998 19.3485C8.84087 19.3485 5.70801 17.0015 5.70801 14.1053C5.70801 11.2502 8.18652 8.08103 10.0936 6.76487L8.6442 3.30949C8.58584 3.2076 8.54952 3.0946 8.53758 2.97779C8.52565 2.86099 8.53837 2.74297 8.57492 2.63139C8.61147 2.51981 8.67103 2.41714 8.74976 2.33003C8.82849 2.24292 8.92463 2.17331 9.03196 2.12569C10.9584 1.49326 13.0366 1.49326 14.9631 2.12569C15.0708 2.17286 15.1674 2.24215 15.2466 2.32906C15.3258 2.41598 15.3859 2.51858 15.4229 2.6302C15.4599 2.74183 15.473 2.85999 15.4614 2.97701C15.4498 3.09404 15.4137 3.20731 15.3555 3.30949L13.906 6.76487Z" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
        />
        <path d="M10.0938 6.76489H13.9061" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path
             stroke={colorSecondary}
            d="M5.00913 18.6495C2.21276 18.6495 1.51367 15.8531 1.51367 13.8826C1.55484 12.7279 1.8811 11.6014 2.46335 10.6034C3.0456 9.60547 3.86575 8.7671 4.85067 8.16307L3.67247 6.46381C3.59986 6.35896 3.55731 6.23624 3.54944 6.10894C3.54157 5.98165 3.56867 5.85462 3.62781 5.74162C3.68695 5.62863 3.77587 5.53396 3.88495 5.46787C3.99404 5.40178 4.11912 5.3668 4.24666 5.3667H6.40732" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
        />
        <path
            stroke={colorSecondary}
            d="M10.4421 15.4743C10.6439 15.7396 10.9067 15.9523 11.2082 16.0944C11.5097 16.2366 11.8409 16.3039 12.174 16.2909C13.2357 16.2909 14.097 15.6449 14.097 14.8479C14.097 14.051 13.2357 13.4069 12.174 13.4069C11.1123 13.4069 10.252 12.7609 10.252 11.964C10.252 11.167 11.1132 10.522 12.174 10.522C12.507 10.5085 12.8383 10.5756 13.1399 10.7176C13.4414 10.8596 13.7042 11.0723 13.9059 11.3376" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
        />
        <path
            stroke={colorSecondary}
            d="M12.1738 16.2913V17.2513" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
        />
        <path
            stroke={colorSecondary}
            d="M12.1738 9.56104V10.5221" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
        />
        <path
            stroke={colorSecondary}
            d="M18.991 18.6495C21.7873 18.6495 22.4864 15.8531 22.4864 13.8826C22.4453 12.7279 22.119 11.6014 21.5367 10.6034C20.9545 9.60547 20.1343 8.7671 19.1494 8.16307L20.3276 6.46381C20.4002 6.35896 20.4428 6.23624 20.4507 6.10894C20.4585 5.98165 20.4314 5.85462 20.3723 5.74162C20.3131 5.62863 20.2242 5.53396 20.1151 5.46787C20.0061 5.40178 19.881 5.3668 19.7534 5.3667H17.5928" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"
        />
        </svg>
	);
};
