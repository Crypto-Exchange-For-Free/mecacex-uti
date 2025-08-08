import React, { FC } from 'react';

export const GoBackIcon:FC<{
	className?: string;
	onClick?: () => void;
}> = ({className, onClick}) => {
	return (
		<svg width="18" height="16" viewBox="0 0 18 16" fill="none" xmlns="http://www.w3.org/2000/svg">
			<path d="M1 7.76904L17 7.40446" stroke="#677185" stroke-width="2" stroke-linejoin="round"/>
			<path d="M7.88769 14.769C5.19781 12.0354 3.6897 10.5027 0.999811 7.76904L7.8877 0.769043" stroke="#677185" stroke-width="2" stroke-linejoin="round"/>
		</svg>
	);
};
