import classnames from 'classnames';
import { NewTabPanel } from 'components';
import { useTranslate } from 'hooks/useTranslate';
import { HistoryTable } from 'mobile/components/HistoryTable';
import { TabPane, TabsProps } from 'rc-tabs';
import * as React from 'react';

// tslint:disable-next-line: no-empty-interface
interface WalletHistoryProps {}

export const NewWalletHistoryMobileScreen: React.FC<WalletHistoryProps> = ({}) => {
	const translate = useTranslate();
	const [currentTabIndex, setCurrentTabIndex] = React.useState<number>(0);

	const TAB_LIST_INFO = [
		{
			content: currentTabIndex === 0 ? <HistoryTable type="deposits" /> : null,
			label: (i: number) => {
				const classActive = classnames('wallet-history-mobile-title', {
					'wallet-history-mobile-title__deposit-active': i === 0,
				});
				return <div className={classActive}>{  translate('page.mobile.wallets.deposit.history')}</div>;
			},
		},
		{
			content: currentTabIndex === 1 ? <HistoryTable type="withdraws" /> : null,
			label: (i: number) => {
				const classActive = classnames('wallet-history-mobile-title', {
					'wallet-history-mobile-title__withdraw-active': i === 1,
				});
				return <div className={classActive}>{translate( 'page.mobile.wallets.withdraw.history') }</div>;
			},
		},
		{
			content: currentTabIndex === 2 ? <HistoryTable type="earns" /> : null,
			label: (i: number) => {
				const classActive = classnames('wallet-history-mobile-title', {
					'wallet-history-mobile-title__earn-active': i === 1,
				});
				return <div className={classActive}>{translate( 'page.body.history.earn') }</div>;
			},
		},
	];

	const onChangeTabIndex: TabsProps['onChange'] = key => {
		setCurrentTabIndex(Number(key));
	};

	return (
		<div className="td-mobile-screen-wallet-history">

			<h3 className='td-mobile-screen-wallet-history__heading' >{translate('page.body.landing.header.history')}</h3>
			<NewTabPanel onChange={onChangeTabIndex}>
				{TAB_LIST_INFO.map((tabInfo, i) => (
					<TabPane key={i} tab={tabInfo.label(i)}>
						{tabInfo.content}
					</TabPane>
				))}
			</NewTabPanel>
		</div>
	);
};
