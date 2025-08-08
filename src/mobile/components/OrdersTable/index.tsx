import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import filterIcon from './assets/filterIcon.svg';
import { EmptyData, LoadingGif, TabPanel } from '../../../components';
import { useUserOrdersHistoryFetch } from '../../../hooks';
import {
	historyAllFetch,
	marketsFetch,
	ordersHistoryCancelFetch,
	resetHistory,
	selectHistory,
	selectHistoryLoading,
	selectOrdersHistory,
	selectOrdersHistoryLoading,
	selectShouldFetchCancelAll,
	selectShouldFetchCancelSingle,
	WalletHistoryList,
} from '../../../modules';
import { OrdersItem } from './OrdersItem';
import { useTranslate } from 'hooks/useTranslate';
import { Image, Modal, Select } from 'antd';
import ReactPaginate from 'react-paginate';
import { OrderCommon } from 'modules/types';
import { TradeItem } from './TradeItem';
import { MobileFilterOrdersHistory } from '../MobileFilterOrdersHistory';
const NUMBER_ITEM_DISPLAY = 12;
const userOrdersHistoryTabs = ['open', 'all'];
const tabMapping = { '0': 'open', '1': 'all', '2': 'trade' };
const OrdersComponent: React.FC = () => {
	const translate = useTranslate();
	const dispatch = useDispatch();

	const [currentTabIndex, setCurrentTabIndex] = React.useState(0);
	const isOrderTab = currentTabIndex === 0 || currentTabIndex === 1;
	const isTradeTab = currentTabIndex === 2;
	const [paginationState, setPaginationState] = React.useState(0);
	const [isOpenFilter, setIsOpenFilter] = React.useState(false);

	const orders = useSelector(selectOrdersHistory);
	const shouldFetchCancelAll = useSelector(selectShouldFetchCancelAll);
	const shouldFetchCancelSingle = useSelector(selectShouldFetchCancelSingle);
	const list = useSelector(selectHistory);
	const fetchingTradeHistory = useSelector(selectHistoryLoading);
	const fetchingOrder = useSelector(selectOrdersHistoryLoading);

	const filteredOrders = React.useMemo(() => {
		return currentTabIndex === 0 ? orders.filter(o => ['wait', 'pending'].includes(o.state)) : orders;
	}, [orders, currentTabIndex]);
	const [listData, setListData] = React.useState<OrderCommon[] | WalletHistoryList>(filteredOrders);
	const isEmptyData = listData.length <=0;
	const dispatchFetchMarkets = React.useCallback(() => dispatch(marketsFetch()), [dispatch]);
	React.useEffect(() => {
		if (isOrderTab) setListData(filteredOrders);
		else setListData(list);
	}, [filteredOrders, currentTabIndex]);
	React.useEffect(() => {
		dispatch(historyAllFetch({ page: 1, type: 'trades', limit: 25 }));
	}, [dispatch]);
	React.useEffect(() => {
		dispatchFetchMarkets();
	}, [dispatchFetchMarkets]);
	useUserOrdersHistoryFetch(0, userOrdersHistoryTabs[currentTabIndex], 25);

	const handleCloseFilter = () => {
		setIsOpenFilter(false);
	};
	React.useEffect(() => {
		if (isTradeTab) {
			resetHistory();
			dispatch(historyAllFetch({ page: 1, type: 'trades', limit: 25 }));
			setPaginationState(0);
		}
		setPaginationState(0);
	}, [currentTabIndex]);
	const handleCancelSingleOrder = (id: number) => {
		if (shouldFetchCancelAll && shouldFetchCancelSingle) {
			dispatch(
				ordersHistoryCancelFetch({
					id,
					type: userOrdersHistoryTabs[currentTabIndex],
					list: filteredOrders,
				}),
			);
		}
	};
	const renderTab = (tabIndex: number) => {
		const paginatedData = React.useMemo(() => {
			const start = paginationState * NUMBER_ITEM_DISPLAY;
			const end = start + NUMBER_ITEM_DISPLAY;
			return listData.slice(start, end);
		}, [listData, paginationState]);

		const renderOrders = () => {
			if (fetchingOrder && isOrderTab) {
				return <LoadingGif />;
			}
			return (paginatedData as OrderCommon[]).map((order, index) => (
				<OrdersItem key={index} order={order} handleCancel={handleCancelSingleOrder} />
			));
		};

		const renderTrades = () => {
			if (fetchingTradeHistory && isTradeTab) {
				return <LoadingGif />;
			}
			return (paginatedData as WalletHistoryList).map((trade, index) => <TradeItem key={index} trade={trade} />);
		};

		return (
			<div key={tabIndex} className="pg-mobile-orders-table__content">
				{!isEmptyData ? isOrderTab ? renderOrders() : renderTrades() : <EmptyData />}
			</div>
		);
	};

	const renderTabs = () => [
		{
			content: currentTabIndex === 0 ? renderTab(currentTabIndex) : null,
			label: translate('page.body.landing.header.openOrder'),
		},
		{
			content: currentTabIndex === 1 ? renderTab(currentTabIndex) : null,
			label: translate('page.body.trade.header.orderHistory'),
		},
		{
			content: currentTabIndex === 2 ? renderTab(currentTabIndex) : null,
			label: translate('page.body.history.sidebar.trade'),
		},
	];
	const renderOptionalHead = () => {
		return (
			<div className="pg-mobile-orders-table__filter" onClick={() => setIsOpenFilter(true)}>
				<Image width={20} preview={false} src={filterIcon} /> <span>Filter</span>
			</div>
		);
	};
	const renderHistoryTitle = () => {
		switch (currentTabIndex) {
			case 0:
				return translate('page.body.landing.header.openOrder');
			case 1:
				return translate('page.body.trade.header.orderHistory');
			case 2:
				return translate('page.body.history.sidebar.trade');
			default:
				return '';
		}
	};
	const handlePageClick = (selectedItem: { selected: number }) => {
		setPaginationState(selectedItem.selected);
	};
	const onFilter = (dataFilter: WalletHistoryList) => {
		setPaginationState(0);
		setListData(dataFilter);
	};
	const onRestFilter = () => {
		if (isOrderTab) setListData(filteredOrders);
		else setListData(list);
		setPaginationState(0);
	};

	const renderPagination = () => {
		return (
			!isEmptyData && (
				<ReactPaginate
					previousLabel={'<'}
					nextLabel={'>'}
					breakLabel={'...'}
					breakClassName={'break-me'}
					pageCount={listData.length / NUMBER_ITEM_DISPLAY}
					marginPagesDisplayed={2}
					pageRangeDisplayed={5}
					onPageChange={handlePageClick}
					containerClassName={'pagination'}
					activeClassName={'active'}
					forcePage={paginationState}
				/>
			)
		);
	};
	const dataToFilter = isOrderTab ? filteredOrders : list;
	return (
		<div className="pg-mobile-orders-table">
			<h3>{renderHistoryTitle()}</h3>

			<TabPanel
				panels={renderTabs()}
				currentTabIndex={currentTabIndex}
				onCurrentTabChange={setCurrentTabIndex}
				optionalHead={renderOptionalHead()}
			/>
			{renderPagination()}
			<Modal className="pg-mobile-orders-table__modal" title="Filter" onCancel={handleCloseFilter} visible={isOpenFilter}>
				<MobileFilterOrdersHistory
					onFilter={onFilter}
					onRestFilter={onRestFilter}
					data={dataToFilter}
					tab={tabMapping[currentTabIndex]}
					handleCloseFilter={handleCloseFilter}
				/>
			</Modal>
		</div>
	);
};

export const OrdersTable = React.memo(OrdersComponent);
