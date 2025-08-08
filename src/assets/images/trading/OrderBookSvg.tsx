import * as React from 'react';

interface OrderBookSvgProps {
	active?: boolean;
}

type Props = React.SVGProps<SVGSVGElement> & OrderBookSvgProps;

export const OrderBookSvg: React.FC<Props> = ({ active, ...props }) => (
	<svg
		width="25"
		height="25"
		viewBox="0 0 16 16"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
		fillOpacity={active ? 1 : 0.5}
	>
		<rect x="2.03259" y="1.22131" width="4.65306" height="6.10705" rx="0.265232" fill="#E35561" />
		<rect x="2.03259" y="8.54999" width="4.65306" height="6.10705" rx="0.265232" fill="#5DC787" />
		<rect
			x="14.8286"
			y="1.22131"
			width="2.44282"
			height="6.97959"
			rx="0.265232"
			transform="rotate(90 14.8286 1.22131)"
			fill="#868E9B"
		/>
		<rect
			x="14.8286"
			y="4.8855"
			width="2.44282"
			height="6.97959"
			rx="0.265232"
			transform="rotate(90 14.8286 4.8855)"
			fill="#868E9B"
		/>
		<rect
			x="14.8286"
			y="8.54999"
			width="2.44282"
			height="6.97959"
			rx="0.265232"
			transform="rotate(90 14.8286 8.54999)"
			fill="#868E9B"
		/>
		<rect
			x="14.8286"
			y="12.2142"
			width="2.44282"
			height="6.97959"
			rx="0.265232"
			transform="rotate(90 14.8286 12.2142)"
			fill="#868E9B"
		/>
	</svg>
);

export const OrderBookBuySvg: React.FC<Props> = ({ active, ...props }) => (
	<svg
		width="25"
		height="25"
		viewBox="0 0 17 16"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
		fillOpacity={active ? 1 : 0.5}
	>
		<g>
			<rect x="2.11023" y="1.22131" width="4.96327" height="13.4355" rx="0.246287" fill="#5DC787" />
			<rect
				x="15.7592"
				y="1.22131"
				width="2.44282"
				height="7.4449"
				rx="0.246287"
				transform="rotate(90 15.7592 1.22131)"
				fill="#868E9B"
			/>
			<rect
				x="15.7592"
				y="4.88556"
				width="2.44282"
				height="7.4449"
				rx="0.246287"
				transform="rotate(90 15.7592 4.88556)"
				fill="#868E9B"
			/>
			<rect
				x="15.7592"
				y="8.5498"
				width="2.44282"
				height="7.4449"
				rx="0.246287"
				transform="rotate(90 15.7592 8.5498)"
				fill="#868E9B"
			/>
			<rect
				x="15.7592"
				y="12.2141"
				width="2.44282"
				height="7.4449"
				rx="0.246287"
				transform="rotate(90 15.7592 12.2141)"
				fill="#868E9B"
			/>
		</g>
	</svg>
);

export const OrderBookSellSvg: React.FC<Props> = ({ active, ...props }) => (
	<svg
		width="25"
		height="25"
		viewBox="0 0 17 16"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
		fillOpacity={active ? 1 : 0.5}
	>
		<g>
			<rect
				x="2.11023"
				y="1.22137"
				width="4.96327"
				height="13.4355"
				rx="0.256106"
				fill="#E35561"
				fillOpacity={active ? 1 : 0.5}
			/>
			<rect
				x="15.7592"
				y="1.22137"
				width="2.44282"
				height="7.4449"
				rx="0.256106"
				transform="rotate(90 15.7592 1.22137)"
				fill="#868E9B"
			/>
			<rect
				x="15.7592"
				y="4.88568"
				width="2.44282"
				height="7.4449"
				rx="0.256106"
				transform="rotate(90 15.7592 4.88568)"
				fill="#868E9B"
			/>
			<rect
				x="15.7592"
				y="8.54993"
				width="2.44282"
				height="7.4449"
				rx="0.256106"
				transform="rotate(90 15.7592 8.54993)"
				fill="#868E9B"
			/>
			<rect
				x="15.7592"
				y="12.214"
				width="2.44282"
				height="7.4449"
				rx="0.256106"
				transform="rotate(90 15.7592 12.214)"
				fill="#868E9B"
			/>
		</g>
	</svg>
);
