import assets from 'assets';
import React from 'react';

interface IconProps {
	className?: string;
	active?: boolean;
}

export const HomeIcon: React.FC<IconProps> = ({ className, active }) => {
	const color = active ? "var(--green)" : "#868E9B";

	return (
		<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path
			fill={color}
			d="M15.8384 0.161377V3.84219L7.99976 11.6808L0.161133 3.84219V0.161377H0.502941L7.99721 7.65565L15.4966 0.161377H15.8384Z"
		/>
		<path
			fill={color}
			d="M15.8379 7.52051V15.8387H15.6874L11.6035 11.7548L15.8379 7.52051Z"
		/>
		<path
			fill={color}
			d="M4.39292 11.7548L0.30908 15.8387H0.161133V7.52051L4.39292 11.7548Z"
		/>
		</svg>
	);
};
