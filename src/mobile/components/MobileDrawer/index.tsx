import { Drawer, DrawerProps } from 'antd';
import { CloseIcon } from 'assets/icons';
import React, { FC } from 'react';

interface MobileDrawer extends DrawerProps {}
export const MobileDrawer: FC<MobileDrawer> = props => {
	return (
		<Drawer {...props} closeIcon={<CloseIcon />}>
			{props.children}
		</Drawer>
	);
};

MobileDrawer.defaultProps = {
	height: '100vh',
	width: '100vw',
	placement: 'bottom',
	zIndex: 9999999,
};
