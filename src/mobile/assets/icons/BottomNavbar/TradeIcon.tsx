import React from 'react';

interface IconProps {
	className?: string;
	active?: boolean;
}

export const TradeIcon: React.FC<IconProps> = ({ className, active }) => {
	const colorPrimary = active ? 'var(--green)' : '#868E9B';
	const colorSecondary = active ? '#fff' : '#677185';

	return (
		<svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path d="M15.3317 11.0403C16.1351 10.9346 16.8929 10.6063 17.5195 10.0924C18.1461 9.57856 18.6164 8.89969 18.8772 8.13255C19.1381 7.36542 19.1791 6.54061 18.9956 5.75139C18.8121 4.96217 18.4115 4.24 17.839 3.66655C17.2665 3.0931 16.545 2.69123 15.756 2.50637C14.967 2.32152 14.142 2.36106 13.3743 2.62051C12.6067 2.87997 11.9269 3.349 11.4118 3.97457C10.8968 4.60014 10.5671 5.3573 10.46 6.16045" stroke={colorSecondary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M13.7031 13.2024C13.7031 11.7688 13.1336 10.394 12.12 9.38029C11.1063 8.3666 9.73142 7.79712 8.29785 7.79712" stroke={colorSecondary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M3.92158 9.95923C3.49842 10.5508 3.19594 11.2257 3.03262 11.9427C2.86931 12.6597 2.84859 13.4037 2.97174 14.1293C3.09489 14.8549 3.35932 15.5468 3.74886 16.1628C4.1384 16.7787 4.64487 17.3057 5.23731 17.7115C5.82975 18.1174 6.49571 18.3935 7.19448 18.5232C7.89325 18.6528 8.61014 18.6331 9.30134 18.4654C9.99254 18.2976 10.6435 17.9853 11.2145 17.5476C11.7854 17.1098 12.2644 16.5558 12.6221 15.9194" stroke={colorSecondary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M1.37207 4.08105L3.2977 7.29043L6.50708 5.36481" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M7.73837 1C6.55018 1.43328 5.53695 2.2444 4.85411 3.30894C4.17126 4.37348 3.85651 5.63264 3.95815 6.89328" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M20.6282 16.9189L18.7025 13.7095L15.4932 15.6351" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M14.2617 20C15.4496 19.5668 16.4626 18.7559 17.1454 17.6917C17.8283 16.6275 18.1432 15.3688 18.0419 14.1084" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		</svg>
	);
};
