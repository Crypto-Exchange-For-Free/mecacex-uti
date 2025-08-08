import classNames from 'classnames';
import React from 'react';
import { IconBaseProps } from 'react-icons';
import { FaFacebook } from 'react-icons/fa';
import X from './x-social-media-black-icon.svg';
interface IconsProps {
	wrapperClassName?: string;
}

type Props = IconBaseProps & IconsProps;
const FacebookIcon = (props: Props) => {
	const { wrapperClassName, ...baseProps } = props;
	const className = classNames(wrapperClassName, 'd-flex align-items-center');
	return (
		<span
			className={className}
			style={{
				fontSize: '2rem',
				marginTop: '2rem',
				padding: '.7rem',
				borderRadius: '100px',
				backgroundColor: '#000',
			}}
		>
			<img src={X} alt="X" width="20" height="20"></img>
		</span>
	);
};

export default FacebookIcon;
