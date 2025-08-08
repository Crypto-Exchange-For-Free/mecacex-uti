import classNames from 'classnames';
import Tabs, { TabsProps, TabPane } from 'rc-tabs';
import * as React from 'react';

// tslint:disable-next-line: no-empty-interface

export interface TabItem {
  label: string;
  content: React.ReactNode;
  value: string;
}
export interface AppTabsProps extends TabsProps {
  tabList: TabItem[];
  renderTabs?: (tabList: TabItem[]) => React.ReactNode;
}

const AppTabs: React.FC<AppTabsProps> = ({ tabList, className, renderTabs, ...props }) => {
  const appClassName = classNames('app-tabs', className);
  return (
    <Tabs prefixCls={'td-tabs'} className={appClassName} {...props}>
      {!renderTabs &&
        tabList.map((tabInfo, i) => (
          <TabPane tab={tabInfo.label} key={tabInfo.value} tabKey={tabInfo.value}>
            {tabInfo.content}
          </TabPane>
        ))}

      {renderTabs && renderTabs(tabList)}
    </Tabs>
  );
};

export default AppTabs;
