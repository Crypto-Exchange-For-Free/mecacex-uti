import { Drawer, DrawerProps } from 'antd';
import classNames from 'classnames';
import React from 'react';
import { isMobile } from 'react-device-detect';

interface AppDrawerProps extends DrawerProps {
  children: React.ReactNode;
  header?: React.ReactNode;
}
/**
 * A functional component that renders an AppDrawer.
 *
 * @param {AppDrawerProps} props - The properties for the AppDrawer component.
 * @return {JSX.Element} The rendered AppDrawer component.
 */
const AppDrawer = ({ className, header, ...props }: AppDrawerProps) => {
  const appClassName = classNames(
    'app-drawer',
    { 'td-mobile-cpn-current-market-info__drawer app-drawer-mobile': isMobile },
    className,
  );
  return (
    <Drawer className={appClassName} {...props}>
      <div className='app-drawer-header'>{header}</div>
      <div className='app-drawer-content'>{props.children}</div>
    </Drawer>
  );
};

export default AppDrawer;
