import React from 'react';

interface IconProps {
	className?: string;
	active?: boolean;
}

export const WalletIcon: React.FC<IconProps> = ({ className, active }) => {
	const colorPrimary = active ? 'var(--green)' : '#868E9B';
	const colorSecondary = active ? '#fff' : '#677185';

	return (
		<svg width="22" height="21" viewBox="0 0 22 21" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path d="M18.4182 11.2407V8.27327C18.4182 7.87976 18.2619 7.50237 17.9836 7.22412C17.7054 6.94587 17.328 6.78955 16.9345 6.78955H2.83919C2.44568 6.78955 2.06829 6.94587 1.79004 7.22412C1.51179 7.50237 1.35547 7.87976 1.35547 8.27327V18.6593C1.35547 19.0528 1.51179 19.4302 1.79004 19.7084C2.06829 19.9867 2.44568 20.143 2.83919 20.143H16.9345C17.328 20.143 17.7054 19.9867 17.9836 19.7084C18.2619 19.4302 18.4182 19.0528 18.4182 18.6593V14.95" stroke={colorSecondary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M6.31152 3.08032L14.7242 0.884424C14.8187 0.857788 14.9177 0.850583 15.0151 0.863243C15.1125 0.875903 15.2063 0.908165 15.2909 0.958083C15.3755 1.008 15.449 1.07454 15.5072 1.15368C15.5654 1.23282 15.6069 1.32293 15.6293 1.41856L16.0447 3.08032" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		<path d="M19.9023 11.2407H16.193C15.7833 11.2407 15.4512 11.5729 15.4512 11.9826V14.2082C15.4512 14.6179 15.7833 14.95 16.193 14.95H19.9023C20.312 14.95 20.6442 14.6179 20.6442 14.2082V11.9826C20.6442 11.5729 20.312 11.2407 19.9023 11.2407Z" stroke={colorPrimary} stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
		</svg>

	);
};
