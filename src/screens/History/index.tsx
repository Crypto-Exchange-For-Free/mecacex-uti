import classnames from 'classnames';
import { FilterElement } from 'components/FilterElementOrdersHistory';
import {
	historyAllFetch,
	resetHistory,
	selectCurrencies,
	selectHistory,
	selectHistoryLoading,
	selectMarkets,
	selectWallets,
	WalletHistoryList,
} from 'modules';
import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { formatNumber, localeDate, preciseData, setDocumentTitle } from '../../helpers';
import { EmptyData } from 'components/EmptyData';
import ReactPaginate from 'react-paginate';
import { useTranslate } from './../../hooks/useTranslate';
import { useCurrenciesFetch } from 'hooks/useCurrenciesFetch';
import fundingIcon from './icons/funding.svg';
import tradeIcon from './icons/trade.svg';
import { getBlockchainLink } from 'helpers/getBlockchainLink';
import LinkIcon from 'assets/icons/LinkIcon';
import { shortenString } from 'helpers/shortenString';
import { fetchCompetitionAwardEarn, selectCompetitionAwardEarn } from 'modules/plugins/competition/awardEarn';
import { getCurrencyPrecision } from 'helpers/getCurrencyPrecision';
import formatDateAndTime from 'helpers/formatDateAndTime';
const NUMBER_ITEM_DISPLAY = 15;

export const HistoryScreen = () => {
	const translate = useTranslate();
	const intl = useIntl();
	const sideBarTabs = [
		{ index: 1, tab: 'funding', title: translate('page.body.history.sidebar.funding'), icon: fundingIcon },
		{ index: 2, tab: 'trade', title: translate('page.body.history.sidebar.trade'), icon: tradeIcon },
	];
	const [historyTab, setHistoryTab] = useState(sideBarTabs[0]);
	const tabMapping = ['deposits', 'withdraws', 'trades'];
	type TTab = typeof tabMapping[number];

	const [tab, setTab] = useState<TTab>('deposits');
	const dispatch = useDispatch();
	// const [maxPage, setMaxPage] = useState(1);
	const [paginationState, setPaginationState] = useState(0);

	const currencies = useSelector(selectCurrencies);
	const marketsData = useSelector(selectMarkets);
	const wallets = useSelector(selectWallets);
	const list = useSelector(selectHistory);
	const fetching = useSelector(selectHistoryLoading);

	const [listData, setListData] = useState<any>(list);
	const { payload: earnData, loading: earnDataFetching } = useSelector(selectCompetitionAwardEarn);
	// hooks
	useCurrenciesFetch();
	useEffect(() => { setListData(earnData) }, [earnData])

	useEffect(() => {
		setDocumentTitle('History');
		if (tab == 'earns') {
			dispatch(fetchCompetitionAwardEarn())
			return;
		}
		dispatch(historyAllFetch({ page: 1, type: tab, limit: 25 }));
	}, [tab]);

	useEffect(() => {
		// const newMaxPage = Math.ceil(list.length / limitElem) === 0 ? 1 : Math.ceil(list.length / limitElem);
		// setMaxPage(Math.ceil(newMaxPage));
		setListData(list);
	}, [list]);

	const onCurrentTabChange = (newTab: string) => {
		if(newTab ==="earns"){
			setTab(newTab);
			setPaginationState(0);
			return;
		}
		if (newTab !== tab) {
			dispatch(resetHistory());
			dispatch(historyAllFetch({ page: 1, type: newTab, limit: 25 }));
			setPaginationState(0);
			setTab(newTab);
		}
	};

	const handleChangeHistoryTab = index => {
		setHistoryTab(sideBarTabs[index]);
		// notice: set default tab when sidebar change. ex: in funding deposits is default selected
		switch (index) {
			case 0:
				onCurrentTabChange('deposits');
				break;
			case 1:
				onCurrentTabChange('trades');
				break;
			default:
				break;
		}
	};
	//-----------------           ------------------//
	const renderTabsLabel = () => {
		const { tab: sidebarTab } = historyTab;
		let labelTabs;
		switch (sidebarTab) {
			case 'funding': {
				labelTabs = [
					{
						className:
							tab === 'deposits'
								? 'history-screen__tabs__label__item history-screen__tabs__label__item--active'
								: 'history-screen__tabs__label__item',
						label: intl.formatMessage({ id: 'page.body.history.deposit' }),
						tabValue: 'deposits',
					},
					{
						className:
							tab === 'withdraws'
								? 'history-screen__tabs__label__item history-screen__tabs__label__item--active'
								: 'history-screen__tabs__label__item',
						label: intl.formatMessage({ id: 'page.body.history.withdraw' }),
						tabValue: 'withdraws',
					},
					{
						className:
							tab === 'earns'
								? 'history-screen__tabs__label__item history-screen__tabs__label__item--active'
								: 'history-screen__tabs__label__item',
						label: intl.formatMessage({ id: 'page.body.history.earn' }),
						tabValue: 'earns',
					},
				];
				break;
			}
			case 'trade': {
				labelTabs = [
					{
						className:
							tab === 'trades'
								? 'history-screen__tabs__label__item history-screen__tabs__label__item--active'
								: 'history-screen__tabs__label__item',
						label: intl.formatMessage({ id: 'page.body.history.trade' }),
						tabValue: 'trades',
					},
				];
				break;
			}
			default:
				labelTabs = [];
		}
		return (
			<React.Fragment>
				{labelTabs.map((label, index) => {
					return (
						<div className={label.className} onClick={() => onCurrentTabChange(label.tabValue)} key={index}>
							{label.label}
						</div>
					);
				})}
			</React.Fragment>
		);
	};
	//-----------------           ------------------//
	const renderHeadersTable = (type: string) => {
		const headersTable = () => {
			switch (type) {
				case 'deposits':
					return [
						intl.formatMessage({ id: 'page.body.history.deposit.header.date' }),
						intl.formatMessage({ id: 'page.body.history.deposit.header.txid' }),
						intl.formatMessage({ id: 'page.body.history.deposit.header.currency' }),
						intl.formatMessage({ id: 'page.body.history.deposit.header.amount' }),
						intl.formatMessage({ id: 'page.body.history.deposit.header.status' }),
					];
				case 'withdraws':
					return [
						intl.formatMessage({ id: 'page.body.history.deposit.header.date' }),
						intl.formatMessage({ id: 'page.body.history.withdraw.header.address' }),
						intl.formatMessage({ id: 'page.body.history.withdraw.header.currency' }),
						intl.formatMessage({ id: 'page.body.history.withdraw.header.amount' }),
						intl.formatMessage({ id: 'page.body.history.withdraw.header.fee' }),
						intl.formatMessage({ id: 'page.body.history.deposit.header.txid' }),
						intl.formatMessage({ id: 'page.body.history.withdraw.header.status' }),
					];
				case "earns":
					return [
						intl.formatMessage({ id: 'page.new.competition.transfer.table.head.competition' }),
						intl.formatMessage({ id: 'page.new.competition.transfer.table.head.rank' }),
						intl.formatMessage({ id: 'page.new.competition.transfer.table.head.prize' }),
						intl.formatMessage({ id: 'page.new.competition.transfer.table.head.state' }),
						intl.formatMessage({ id: 'page.new.competition.transfer.table.head.updatedAt' }),
					]
				case 'trades':
					return [
						intl.formatMessage({ id: 'page.body.history.trade.header.date' }),
						intl.formatMessage({ id: 'page.body.history.trade.header.side' }),
						intl.formatMessage({ id: 'page.body.history.trade.header.market' }),
						intl.formatMessage({ id: 'page.body.history.trade.header.price' }),
						intl.formatMessage({ id: 'page.body.history.trade.header.amount' }),
						intl.formatMessage({ id: 'page.body.history.trade.header.total' }),
					];
				default:
					return [];
			}
		};

		return headersTable().map((headerTable, index) => {
			return (
				<th scope="col" key={index}>
					{headerTable}
				</th>
			);
		});
	};

	const renderTableRow = (type: TTab, item, index) => {
		switch (type) {
			case 'deposits': {
				const { amount, confirmations, created_at, currency, txid } = item;
				const currencyInfo = wallets && wallets.find(wallet => wallet.currency === currency);
				const blockchainLink = getBlockchainLink(txid, currencyInfo);
				const wallet = wallets.find(obj => obj.currency === currency);
				const itemCurrency = currencies && currencies.find(cur => cur.id === currency);
				const minConfirmations = itemCurrency && itemCurrency.min_confirmations;

				const stateValue =
					item.state === 'submitted' && confirmations !== undefined && minConfirmations !== undefined
						? `${confirmations}/${minConfirmations}`
						: intl.formatMessage({ id: `page.body.history.deposit.content.status.${item.state}` });
				const classname = classnames({
					'history-screen__tabs__content__table__body__item-table--succeed':
						stateValue === 'Wait confirmation' || stateValue === 'Succeed',
					'history-screen__tabs__content__table__body__item-table--failed':
						stateValue === 'Rejected by Admin' || stateValue === 'Rejected by System',
				});

				return (
					<tr key={index}>
						<td>{localeDate(created_at, 'fullDate')}</td>
						<td>
							{shortenString(txid, 16, 8)}
							<a href={blockchainLink} target="_blank" rel="noopener noreferrer"><LinkIcon /></a>
						</td>

						<td>{currency && currency.toUpperCase()}</td>
						<td>{wallet && preciseData(amount, wallet.fixed)}</td>
						<td className={classname}>{stateValue}</td>
					</tr>
				);
			}
			case 'withdraws': {
				const { blockchain_txid, created_at, currency, amount, fee, rid } = item;
				const state = intl.formatMessage({ id: `page.body.history.withdraw.content.status.${item.state}` });
				const currencyInfo = wallets && wallets.find(wallet => wallet.currency === currency);
				const addressLink = getBlockchainLink("", currencyInfo, rid);
				const wallet = wallets.find(obj => obj.currency === currency);

				const classname = classnames({
					'history-screen__tabs__content__table__body__item-table--succeed': state === 'Succeed',
					'history-screen__tabs__content__table__body__item-table--failed': state === 'Failed',
					'history-screen__tabs__content__table__body__item-table--wait': state === 'Waiting',
				});
				const stateString = state === 'Waiting' || state === 'Confirming' ? 'Wait Confirming' : state;
				const blockChainTxidLink = blockchain_txid ?
					(<> {shortenString(blockchain_txid, 14, 6)} <a href={getBlockchainLink(blockchain_txid, currencyInfo)} target="_blank" rel="noopener noreferrer"><LinkIcon /></a></>)
					: "-"
				return (
					<tr key={index}>
						<td>{localeDate(created_at, 'fullDate')}</td>
						<td>
							{shortenString(rid, 14, 6)}
							{<a href={addressLink} target="_blank" rel="noopener noreferrer"><LinkIcon /></a>}
						</td>
						<td>{currency && currency.toUpperCase()}</td>
						<td>{wallet && preciseData(amount, wallet.fixed)}</td>
						<td>{fee}</td>
						<td>
							{blockChainTxidLink}
						</td>
						<td className={classname}>{stateString}</td>
					</tr>
				);
			}
			case 'earns': {
				const { competitionId, rank, prize, isSent, awardCurrency, updatedAt } = item;
				const state = !!isSent ? translate("page.new.competition.transfer.table.head.state.received") : translate("page.new.competition.transfer.table.head.state.calculating");
				const stateStyleByState = item.isSent ? "text-success" : "text-warning";
				return <tr key={index}>
					<td>{competitionId}</td>
					<td>{rank}</td>
					<td>{formatNumber(prize, getCurrencyPrecision(currencies, awardCurrency))} </td>
					<td className={`${stateStyleByState}`}>{state}</td>
					<td>{formatDateAndTime(updatedAt)}</td>
				</tr>
			}
			case 'trades': {
				const { created_at, side, market, price, amount, total, taker_type } = item;

				const marketToDisplay = marketsData.find(m => m.id === market) || {
					name: '',
					price_precision: 0,
					amount_precision: 0,
				};
				const marketName = marketToDisplay ? marketToDisplay.name : market;

				const tdSide = () => {
					const textSide = side || taker_type;
					const classname = classnames({
						'history-screen__tabs__content__table__body__item-table--succeed': textSide === 'buy',
						'history-screen__tabs__content__table__body__item-table--failed': textSide === 'sell',
					});

					return (
						<td className={classname}>
							{intl.formatMessage({ id: `page.body.history.trade.content.side.${textSide}` })}
						</td>
					);
				};

				return (
					<tr key={index}>
						<td>{localeDate(created_at, 'fullDate')}</td>
						{tdSide()}
						<td>{marketName}</td>
						<td>{price}</td>
						<td>{amount}</td>
						<td>{total}</td>
					</tr>
				);
			}
			default: {
				return [];
			}
		}
	};

	const renderTable = () => {
		const bodyTable = () =>
			listData
				.slice(paginationState * NUMBER_ITEM_DISPLAY, paginationState * NUMBER_ITEM_DISPLAY + NUMBER_ITEM_DISPLAY)
				.map((item, index) => {
					return renderTableRow(tab, item, index);
				});
		const emptyData = () => {
			return (
				listData.length == 0 && (
					<div className="text-center history-screen__tabs__content__table pb-5">
						<EmptyData text={translate('page.transaction.table.empty')} />
					</div>
				)
			);
		};

		return fetching || earnDataFetching ? (
			<div className="d-flex justify-content-center mt-5 mb-5">
				<div className="spinner-border text-success spinner-loadding" role="status"></div>
			</div>
		) : (
			<div>
				<table className="history-screen__tabs__content__table">
					<thead className=" history-screen__tabs__content__table__header">
						<tr>{renderHeadersTable(tab)}</tr>
					</thead>
					<tbody className="history-screen__tabs__content__table__body">{bodyTable()}</tbody>
				</table>
				{emptyData()}
			</div>
		);
	};
	//--------------------------render pagination--------------------------//
	// const onClickToPage = (pageIndexTmp: number) => {
	// 	setPageIndex(pageIndexTmp);
	// };
	const handlePageClick = (selectedItem: { selected: number }) => {
		setPaginationState(selectedItem.selected);
	};

	const renderPagination = () => {
		return (
			listData.length > 0 && (
				<ReactPaginate
					previousLabel={'<'}
					nextLabel={'>'}
					breakLabel={'...'}
					breakClassName={'break-me'}
					pageCount={tab === "earns" ? listData.length : list.length / NUMBER_ITEM_DISPLAY}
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
	//-----------------      render fileter bar     ------------------//
	const renderFilterBar = () => {
		const onFilter = (dataFilter: WalletHistoryList) => {
			setPaginationState(0)
			setListData(dataFilter);
			// const newMaxPage = Math.ceil(dataFilter.length / limitElem) === 0 ? 1 : Math.ceil(dataFilter.length / limitElem);
			// setMaxPage(newMaxPage);
		};

		const onRestFilter = () => {
			setListData(list);
			setPaginationState(0)
			// const newMaxPage = Math.ceil(list.length / limitElem) === 0 ? 1 : Math.ceil(list.length / limitElem);
			// setMaxPage(newMaxPage);
		};

		return tab === 'trades' && <FilterElement tab="trades" onFilter={onFilter} onRestFilter={onRestFilter} data={list} />;
	};
	const renderSidebar = () => {
		return sideBarTabs.map((item, index) => {
			const { tab, title, icon } = item;
			return (
				<button
					onClick={() => handleChangeHistoryTab(index)}
					key={tab}
					className={`history-sidebar_item  ${index + 1 === historyTab.index && 'active'}`}
				>
					<img src={icon} alt={title} />
					{title}
				</button>
			);
		});
	};

	return (
		<div className="history-screen-layout">
			<div className="history-sidebar">
				<p>{translate('page.body.history.sidebar.heading')}</p>
				<div className='history-sidebar_container'>{renderSidebar()}</div>
			</div>
			<div className="history-screen history-screen-container">
				<div className="history-screen__tabs ">
					<div className="history-screen__tabs__label   d-flex">{renderTabsLabel()}</div>
					{renderFilterBar()}
					<div className="history-screen__tabs__content">{renderTable()}</div>
					<div className="history-screen__tabs__content__pagination w-100 d-flex justify-content-center">
						{renderPagination()}
					</div>
				</div>
			</div>
		</div>
	);
};
