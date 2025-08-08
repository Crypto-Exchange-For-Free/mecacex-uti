import classNames from 'classnames';
import React from 'react';
import { IconBaseProps } from 'react-icons';
import { FaTwitter } from 'react-icons/fa';
interface IconsProps {
	wrapperClassName?: string;
}

type Props = IconBaseProps & IconsProps;
const TwitterIcon = (props: Props) => {
	const { wrapperClassName, ...baseProps } = props;
	const className = classNames(wrapperClassName, 'd-flex align-items-center');
	return (
		<span
			className={className}
			style={{
				fontSize: '2rem',
				marginTop: '2rem',
				padding: '.5rem',
				borderRadius: '100px',
				backgroundColor: 'rgb(29,161,242)',
			}}
		>
			<FaTwitter {...baseProps} width={30} height={30} color={'rgb(13, 9, 0)'} />
		</span>
	);
};

export default TwitterIcon;
