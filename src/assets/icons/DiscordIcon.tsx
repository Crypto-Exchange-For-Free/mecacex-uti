import classNames from 'classnames';
import React from 'react';
import { IconBaseProps } from 'react-icons';
import { SiDiscord } from 'react-icons/si';
interface DiscordIconsProps {
	wrapperClassName?: string;
}

type Props = IconBaseProps & DiscordIconsProps;
export const DiscordIcon = (props: Props) => {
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
			<SiDiscord {...baseProps} width={30} height={30} />
		</span>
	);
};
