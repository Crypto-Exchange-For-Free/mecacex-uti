import * as React from 'react';

interface ArrowDropIconProps {
	className?: string;
	onClick?: (e?: any) => void;
}

export const ArrowDropIcon: React.FC<ArrowDropIconProps> = (props: ArrowDropIconProps) => {
	return (
		<svg
			width="14"
			height="8"
			viewBox="0 0 14 8"
			className={props.className}
			onClick={props.onClick}
			xmlns="http://www.w3.org/2000/svg"
			fill="none"
		>
			<path
				d="M13.1953 1C10.814 3.34315 9.47895 4.65686 7.09766 7L1 1"
				stroke="#777777"
				strokeWidth="2"
				strokeLinejoin="round"
			/>
		</svg>
	);
};
