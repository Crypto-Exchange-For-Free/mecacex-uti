import { EmptyData } from 'components/EmptyData';
import { FilterElement } from 'components/FilterElementOrdersHistory';
import {
	marketsFetch,
	ordersCancelAllFetch,
	ordersHistoryCancelFetch,
	resetOrdersHistory,
	selectCancelAllFetching,
	selectCancelFetching,
	selectMarkets,
	selectOrdersHistory,
	selectOrdersHistoryLoading,
	selectShouldFetchCancelAll,
	selectUserLoggedIn,
	userOrdersHistoryAllFetch,
} from 'modules';
import React, { useEffect, useState } from 'react';
import { FaTimes } from 'react-icons/fa';
import { FormattedMessage, useIntl } from 'react-intl';
import ReactPaginate from 'react-paginate';
import { useDispatch, useSelector } from 'react-redux';
import { Decimal } from '../../components/Decimal';
import { localeDate, setTradeColor } from '../../helpers';
// import { rangerConnectFetch } from '../../modules/public/ranger';
import { selectRanger } from '../../modules/public/ranger/selectors';
import { OrderCommon } from '../../modules/types';
import { useTranslate } from './../../hooks/useTranslate';
import { Select } from 'antd';
import { times } from 'number-precision';
import DeleteIcon from 'assets/icons/DeleteIcon';

const NUMBER_ITEM_DISPLAY = 20;

export const OrdersTabScreen = () => {
	const [paginationState, setPaginationState] = useState(0);
	const translate = useTranslate();
	const intl = useIntl();
	const [tab, setTab] = useState('open');

	const marketsData = useSelector(selectMarkets);
	const list = useSelector(selectOrdersHistory);
	const fetching = useSelector(selectOrdersHistoryLoading);
	const cancelAllFetching = useSelector(selectCancelAllFetching);
	const cancelFetching = useSelector(selectCancelFetching);
	const rangerState = useSelector(selectRanger);
	const userLoggedIn = useSelector(selectUserLoggedIn);
	const shouldFetchCancelAll = useSelector(selectShouldFetchCancelAll);

	const [listData, setListData] = useState(list);

	const dispatch = useDispatch();
	const handlePageClick = (selectedItem: { selected: number }) => {
		setPaginationState(selectedItem.selected);
	};
	useEffect(() => {
		dispatch(userOrdersHistoryAllFetch({ pageIndex: 1, type: tab, limit: 25 }));
		dispatch(marketsFetch());

		// if (!rangerState.connected) {
		// 	dispatch(rangerConnectFetch({ withAuth: userLoggedIn }));
		// }

		return () => {
			dispatch(resetOrdersHistory());
		};
	}, [dispatch, rangerState.connected, tab, userLoggedIn]);

	useEffect(() => {
		 if(tab === "all")setListData(list.filter(item => item.state !== "wait"));
		 else setListData(list);
		// const newMaxPage = Math.ceil(list.length / NUMBER_ITEM_DISPLAY) === 0 ? 1 : Math.ceil(list.length / NUMBER_ITEM_DISPLAY);
	}, [list]);

	const tabMapping = ['open', 'all'];

	const onCurrentTabChange = (index: number) => {
		if (tabMapping[index] !== tab) {
			dispatch(userOrdersHistoryAllFetch({ pageIndex: 1, type: tabMapping[index], limit: 25 }));
			setPaginationState(0);
			setTab(tabMapping[index]);
		}
	};

	const renderTabsLabel = () => {
		const labelTabs = [
			{
				className:
					tab === 'open'
						? 'order-screen__tabs__label__item order-screen__tabs__label__item--active'
						: 'order-screen__tabs__label__item',
				label: intl.formatMessage({ id: 'page.body.openOrders.tab.new.open' }),
			},
			{
				className:
					tab === 'all'
						? 'order-screen__tabs__label__item order-screen__tabs__label__item--active'
						: 'order-screen__tabs__label__item',
				label: intl.formatMessage({ id: 'page.body.openOrders.tab.all' }),
			},
		];

		return (
			<React.Fragment>
				{labelTabs.map((label, index) => {
					return (
						<div className={label.className} onClick={() => onCurrentTabChange(index)} key={index}>
							{label.label}
						</div>
					);
				})}
			</React.Fragment>
		);
	};


	const setOrderStatus = (status: string) => {
		switch (status) {
			case 'done':
				return (
					<span className="order-screen__tabs__content__table__body__item-table--wait">
						<FormattedMessage id={`page.body.openOrders.content.status.done`} />
					</span>
				);
			case 'cancel':
				return (
					<span className="order-screen__tabs__content__table__body__item-table--failed">
						<FormattedMessage id={`page.body.openOrders.content.status.cancel`} />
					</span>
				);
			case 'wait':
				return (
					<span className="order-screen__tabs__content__table__body__item-table--succeed">
						<FormattedMessage id={`page.body.openOrders.content.status.wait`} />
					</span>
				);
			default:
				return status;
		}
	};

	const handleCancel = (id: number) => () => {
		if (cancelAllFetching || cancelFetching) {
			return;
		}
		dispatch(ordersHistoryCancelFetch({ id, type: tab, list }));
	};
	const handleCancelAllOrders = () => {
		if (shouldFetchCancelAll) {
			dispatch(ordersCancelAllFetch());
		}
	};

	  const renderHeadersTable = () => {
        let headersTable;
        if (tab === 'open') {
            headersTable = [
                intl.formatMessage({ id: 'page.body.history.deposit.header.date' }),
                intl.formatMessage({ id: 'page.body.openOrders.header.orderType' }),
                intl.formatMessage({ id: 'page.body.openOrders.header.pair' }),
                intl.formatMessage({ id: 'page.body.openOrders.header.side' }),
                intl.formatMessage({ id: 'page.body.openOrders.header.totalValue' }),
                intl.formatMessage({ id: 'page.body.openOrders.header.price' }),
                intl.formatMessage({ id: 'page.body.openOrders.header.filled.quantity' }),
                intl.formatMessage({ id: 'page.body.openOrders.header.order.id' }),
                intl.formatMessage({ id: 'page.body.openOrders.header.status' }),
                <div>
                    <span  onClick={handleCancelAllOrders}>
                        {intl.formatMessage({ id:'page.body.openOrders.header.button.cancelAll' })}
                    </span>
                </div>,
            ];
        } else if (tab === 'all') {
            headersTable = [
				intl.formatMessage({ id: 'page.body.history.deposit.header.date' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.orderType' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.pair' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.side' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.price' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.amount' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.executed' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.remaining' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.costRemaining' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.order.id' }),
				intl.formatMessage({ id: 'page.body.openOrders.header.status' }),
            ];
        }

        return headersTable.map((headerTable, index: number) => {
            return (
                <th scope='col' key={index}>
                    {headerTable}
                </th>
            );
        });
    };
	const renderTableRow = (item, index) => {
        const {
            id,
            executed_volume,
            market,
            ord_type,
            price,
            avg_price,
            remaining_volume,
            origin_volume,
            side,
            state,
            updated_at,
            created_at,
        } = item;
        const currentMarket = marketsData.find(m => m.id === market) || {
            name: '',
            price_precision: 0,
            amount_precision: 0,
        };
        const marketName = currentMarket ? currentMarket.name : market;
        const costRemaining = remaining_volume * price; // price or avg_price ???
        const date = localeDate(updated_at ? updated_at : created_at, 'fullDate');
        const status = setOrderStatus(state);
        const actualPrice = ord_type === 'market' || status === 'done' ? avg_price : price;
        if (tab === 'open') {
            return (
                <tr key={index}>
                    <td>{date}</td>
                    <td>{ord_type}</td>
                    <td>{marketName}</td>
                    <td style={{ color: setTradeColor(side).color }}>{side}</td>
                    <td>
                        <Decimal key={id} fixed={currentMarket.amount_precision}>
                            {times(origin_volume, actualPrice)}
                        </Decimal>
                    </td>
                    <td>
                        <Decimal key={id} fixed={currentMarket.price_precision}>
                            {actualPrice}
                        </Decimal>
                    </td>
                    <td>
					<React.Fragment key={id}>
						<Decimal fixed={currentMarket.amount_precision}>
							{executed_volume}
						</Decimal>
						{' / '}
						<Decimal fixed={currentMarket.amount_precision}>
							{origin_volume}
						</Decimal>
					</React.Fragment>
                    </td>
                    <td>{item.id}</td>
                    <td>{status}</td>
                    <td className='text-right order-screen__tabs__content__table__body__item-table--icon'>
                        {state === 'wait' && <DeleteIcon key={id} onClick={handleCancel(id)}/> }
                    </td>
                </tr>
            );
        } else if (tab === 'all') {
            return (
				<tr key={index}>
				<td>{date}</td>
				<td >{ord_type}</td>
				<td>{marketName}</td>
				<td style={{ color: setTradeColor(side).color }}>{side}</td>
				<td>
					<Decimal key={id} fixed={currentMarket.price_precision}>
						{actualPrice}
					</Decimal>
				</td>
				<td>
					<Decimal key={id} fixed={currentMarket.amount_precision}>
						{origin_volume}
					</Decimal>
				</td>
				<td>
					<Decimal key={id} fixed={currentMarket.amount_precision}>
						{executed_volume}
					</Decimal>
				</td>
				<td>
					<Decimal key={id} fixed={currentMarket.amount_precision}>
						{remaining_volume}
					</Decimal>
				</td>
				<td>
					<Decimal key={id} fixed={currentMarket.amount_precision}>
						{costRemaining.toString()}
					</Decimal>
				</td>
				<td>{item.id}</td>
				<td>{status}</td>
			</tr>
            );
        } else return null;
    };

	const renderTable = () => {
		const indexElemStart = (paginationState) * NUMBER_ITEM_DISPLAY;
		const indexElemStop = (paginationState) * NUMBER_ITEM_DISPLAY + NUMBER_ITEM_DISPLAY;

		const bodyTable = () =>
			listData.slice(indexElemStart, indexElemStop).map((item, index) => {
				return renderTableRow(item, index);
			});
		const emptyData = () => {
			return listData.length === 0 ? (
				<div className="text-center order-screen__tabs__content__table pb-5">
				<EmptyData text={translate('page.transaction.table.empty')} />
				</div>
			) : (
				''
			);
		};

		return fetching ? (
			<div className="d-flex justify-content-center mt-5 mb-5">
				<div className="spinner-border text-success spinner-loadding" role="status"></div>
			</div>
		) : (
			<div>
				<table className="order-screen__tabs__content__table">
					<thead className=" order-screen__tabs__content__table__header">
						<tr>{renderHeadersTable()}</tr>
					</thead>
					<tbody className=" order-screen__tabs__content__table__body">{bodyTable()}</tbody>
				</table>
				{emptyData()}
			</div>
		);
	};

	//--------------------------render pagination--------------------------//

	const renderPagination = () => {
		return (
			<ReactPaginate
				previousLabel={'<'}
				nextLabel={'>'}
				breakLabel={'...'}
				breakClassName={'break-me'}
				pageCount={list.length / NUMBER_ITEM_DISPLAY}
				marginPagesDisplayed={2}
				pageRangeDisplayed={5}
				onPageChange={handlePageClick}
				containerClassName={'pagination'}
				activeClassName={'active'}
				forcePage={paginationState}
			/>
		);
	};

	const renderFilterBar = () => {
		const onFilter = (dataFilter: OrderCommon[]) => {
			setPaginationState(0);
			setListData(dataFilter);
			// const newMaxPage = Math.ceil(dataFilter.length / limitElem) === 0 ? 1 : Math.ceil(dataFilter.length / limitElem);
			// setMaxPage(newMaxPage);
		};

		const onRestFilter = () => {
			setListData(list);
			setPaginationState(0);
			// const newMaxPage = Math.ceil(list.length / limitElem) === 0 ? 1 : Math.ceil(list.length / limitElem);
			// setMaxPage(newMaxPage);
		};
		return  <FilterElement onFilter={onFilter} onRestFilter={onRestFilter} data={list} tab={tab} />;
	};
	const renderFilter = ()=>{
		return <>
			<Select placeholder="Type"/>
			<Select placeholder="Pair"/>
			<Select placeholder="Side"/>
		</>
	}
	return (
		<div className="td-layout-desktop">
			<div className="order-screen">
				<div className="order-screen__title"> <p>{translate('page.orderOpen.orders.new.title')}</p></div>
				<div className="order-screen__tabs ">
					<div className="order-screen__tabs__label   d-flex">{renderTabsLabel()}</div>
					{/* <div className="order-screen__tabs__filter   d-flex">{renderFilter()}</div> */}
					{renderFilterBar()}
					<div className="order-screen__tabs__content">{renderTable()}</div>
					<div className="order-screen__tabs__content__pagination w-100 d-flex justify-content-center">
						{listData.length > 0 && renderPagination()}
					</div>
				</div>
			</div>
		</div>
	);
};
