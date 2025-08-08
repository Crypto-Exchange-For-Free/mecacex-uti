import React from 'react';
import { useHistory } from 'react-router';

interface LinkProps extends React.DetailedHTMLProps<React.AnchorHTMLAttributes<HTMLAnchorElement>, HTMLAnchorElement> {
	to: string;
}
export const Link = (props: LinkProps) => {
	const history = useHistory();
	return (
		<React.Fragment>
			<a
				{...props}
				onClick={e => {
					e.preventDefault();
					props.onClick && props.onClick(e);
					history.push(props.to);
				}}
			></a>
		</React.Fragment>
	);
};
