import React from 'react';
import loadingGif from 'assets/images/newLoading.gif';
// import { useSelector } from 'react-redux';
// import { selectMobileDeviceState } from 'modules';
import classNames from 'classnames';

interface LoadingGifProps extends React.DetailedHTMLProps<React.HTMLAttributes<HTMLDivElement>, HTMLDivElement> {
	imageClassName?: string;
	imageStyle?: React.CSSProperties;
	overlay?: boolean;
	alt?: string;
}
export const LoadingGif = React.memo((props: LoadingGifProps) => {
	// const isMobileDevice = useSelector(selectMobileDeviceState);
	const { imageStyle, imageClassName, overlay, alt } = props;

	const className = classNames(
		overlay ? 'loading-gif-overlay' : 'd-flex w-100 mt-4 flex-column justify-content-center align-items-center',
		props.className,
	);
	return (
		<div
			className={className}
			style={{
				padding: '1rem 0',
			}}
			{...props}
		>
			<img
				style={{
					objectFit: 'cover',
					height: '5rem',
					...imageStyle,
				}}
				src={loadingGif}
				alt={alt || 'loading'}
				className={imageClassName}
			/>
		</div>
	);
});
