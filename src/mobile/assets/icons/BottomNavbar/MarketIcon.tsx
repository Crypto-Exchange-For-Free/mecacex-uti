import React from 'react';

interface IconProps {
	className?: string;
	active?: boolean;
}

export const MarketIcon: React.FC<IconProps> = ({ className, active }) => {
	const colorPrimary = active ? 'var(--green)' : '#868E9B';
	const colorSecondary = active ? '#fff' : '#677185';

	return (
		<svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path d="M1.50781 7.80729C1.50781 7.57717 1.69436 7.39062 1.92448 7.39062H5.36198C5.5921 7.39062 5.77865 7.57717 5.77865 7.80729V16.1927C5.77865 16.4228 5.5921 16.6094 5.36198 16.6094H1.92448C1.69436 16.6094 1.50781 16.4228 1.50781 16.1927V7.80729Z" stroke={colorSecondary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M3.64355 4.89062V7.39062" stroke={colorSecondary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M3.64355 16.6094V19.1094" stroke={colorSecondary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M10.2207 3.80729C10.2207 3.57717 10.4073 3.39062 10.6374 3.39062H14.0749C14.305 3.39062 14.4916 3.57717 14.4916 3.80729V12.1927C14.4916 12.4228 14.305 12.6094 14.075 12.6094H10.6375C10.4073 12.6094 10.2207 12.4228 10.2207 12.1927V3.80729Z" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M12.3564 0.890625V3.39062" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M12.3564 12.6094V15.1094" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		</svg>

	);
};
