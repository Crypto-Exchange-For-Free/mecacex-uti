import classNames from 'classnames';
import React from 'react';
import { IconBaseProps } from 'react-icons';
import { FaTelegramPlane } from 'react-icons/fa';
interface IconsProps {
	wrapperClassName?: string;
}

type Props = IconBaseProps & IconsProps;
 const TelegramIcon = (props: Props) => {
	const { wrapperClassName, ...baseProps } = props;
	const className = classNames(wrapperClassName, 'd-flex align-items-center');
	return (
		<span
			className={className}
			style={{
				fontSize: '2rem',
				marginTop: '0.5rem',
			}}
		>
			<FaTelegramPlane {...baseProps} width={30} height={30} color={'var(--icon-primary-color)'} />
		</span>
	);
};

export default TelegramIcon;
