import { Image } from 'antd';
import { formatNumber, localeDate } from 'helpers';
import { useCurrenciesFetch, useHistoryFetch, useWalletsFetch } from 'hooks';
import { fetchHistory, selectCurrencies, selectHistory, selectNextPageExists, selectWallets } from 'modules';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { DEFAULT_CCY_PRECISION } from '../../../constants';
import { PaginationMobile } from '../Pagination';
import { RowItem } from './Rowitem';
import { EmptyData } from 'components';
import successIcon from '../../assets/icons/successIcon.svg';
import failIcon from '../../assets/icons/failIcon.svg';
import processIcon from '../../assets/icons/processIcon.svg';
import classNames from 'classnames';
import { useTranslate } from 'hooks/useTranslate';
import { getBlockchainLink } from 'helpers/getBlockchainLink';
import LinkIcon from 'assets/icons/LinkIcon';
import { shortenString } from 'helpers/shortenString';
import { fetchCompetitionAwardEarn, selectCompetitionAwardEarn } from 'modules/plugins/competition/awardEarn';
import { getCurrencyPrecision } from 'helpers/getCurrencyPrecision';
import formatDateAndTime from 'helpers/formatDateAndTime';
type CellData = string | number | React.ReactNode | undefined;

const DEFAULT_LIMIT = 6;

const HistoryTable = (props: any) => {
	const [pageIndex, setPageIndex] = React.useState(1);
	const dispatch = useDispatch();
	const list = useSelector(selectHistory);
	const { payload: earnData, loading: earnDataFetching } = useSelector(selectCompetitionAwardEarn);
	const wallets = useSelector(selectWallets);
	const currencies = useSelector(selectCurrencies);
	const nextPageExists = useSelector(state => selectNextPageExists(state as any, props.limit || DEFAULT_LIMIT));
	const translate = useTranslate();
	useWalletsFetch();
	useCurrenciesFetch();
	React.useEffect(()=> {
		if(props.type === "earns"){
			dispatch(fetchCompetitionAwardEarn())
			return;
		}
		dispatch(fetchHistory({ type: props.type, limit: props.limit || DEFAULT_LIMIT, currency:  props.currency, page:  pageIndex - 1  }));
	}, [props.type, props.limit, props.currency, pageIndex])
	
	const successClassName = classNames('td-mobile-cpn-history-table__status-tag', 'status-success');
	const failClassName = classNames('td-mobile-cpn-history-table__status-tag', 'status-failed');
	const processClassName = classNames('td-mobile-cpn-history-table__status-tag', 'status-processing');
	const successElement = (
		<div className={successClassName}>
			<Image src={successIcon} preview={false} width={14} /> <span>{translate('page.body.history.status.success')}</span>
		</div>
	);

	const failElement = (
		<div className={failClassName}>
			<Image src={failIcon} preview={false} width={14} /> <span>{translate('page.body.history.status.failed')}</span>
		</div>
	);

	const processElement = (
		<div className={processClassName}>
			<Image src={processIcon} preview={false} width={14} /> <span>{translate('page.body.history.status.processing')}</span>
		</div>
	);
	const formatTxState = (tx: string, confirmations?: number, minConfirmations?: number) => {
		const checking = <span className="status-checking">{translate('page.body.history.status.checking')}</span>;
		const statusMapping = {
			succeed: successElement,
			failed: failElement,
			accepted: processElement,
			collected: successElement,
			canceled: failElement,
			rejected: failElement,
			processing: processElement,
			prepared: processElement,
			submitted:
				confirmations !== undefined && minConfirmations !== undefined
					? processElement
					: `${confirmations}/${minConfirmations}`,
			skipped: props.type === 'withdraws' ? checking : successElement,
		};

		return statusMapping[tx];
	};
	const renderTxIdElement = (txid, currency) => {
		if (!txid) return '';
		const currencyInfo = wallets ? wallets.find(wallet => wallet.currency === currency) : undefined;
		const href = getBlockchainLink( txid, currencyInfo);
		return (
			<div className="td-mobile-cpn-history-table_item-txid">
				<span>{shortenString(txid)}</span>
				<a href={href} target='blank'>
				<LinkIcon/>
				</a>{' '}
			</div>
		);
	};
	const retrieveData = () => {
		const { currency, type } = props;
		if(type === "earns"){
			return earnData.map(item => {
				const {  prize, isSent, updatedAt, awardCurrency } = item;
				const state = !!isSent ? translate("page.new.competition.transfer.table.head.state.received") : translate("page.new.competition.transfer.table.head.state.calculating");
				const stateStyleByState = item.isSent ? "text-success" : "text-warning";
				return [
				<div className="d-flex flex-column text-white">
					{formatNumber(prize, getCurrencyPrecision(currencies, awardCurrency))} {awardCurrency.toUpperCase()}
					<span className={stateStyleByState}>{state}</span>
				</div>,
				 <div className='text-white'>
					{formatDateAndTime(updatedAt)}
				</div>]
			})
		}
		const histories = list
			.filter((history: any) => (currency ? history.currency === currency : true))
			.sort((a, b) => {
				return new Date(a.created_at) > new Date(b.created_at) ? -1 : 1;
			})
			.map((item: any) => {
				const { fixed } = wallets.find(w => w.currency === item.currency) || { fixed: DEFAULT_CCY_PRECISION };
				const txid = props.type === 'deposits' ? item.txid : item.blockchain_txid;
				const amount = 'amount' in item ? Number(item.amount) : Number(item.price) * Number(item.volume);
				const confirmations = type === 'deposits' && item.confirmations;
				const itemCurrency = currencies && currencies.find(cur => cur.id === currency);
				const minConfirmations = itemCurrency && itemCurrency.min_confirmations;
				const state = 'state' in item ? formatTxState(item.state, confirmations, minConfirmations) : '';
				const txidElement = renderTxIdElement(txid, item.currency);
				const rightBlock = (
					<div>
						{state}
						{txidElement}
					</div>
				);
				return [
					<RowItem amount={amount} fixed={fixed} currency={currency || item.currency} createdAt={item.created_at} />,
					rightBlock,
				];
			});

			return histories;
	};
	
	const tableData = retrieveData().map(row => row.map(a => a));
	const isEmptyTable = tableData.length === 0;
	const renderBody = (rows: CellData[][]) => {
		if (isEmptyTable) return <EmptyData />;
		const rowElements = rows.map((row, i) => {
			return (
				<tr  key={i}>
					{row.map((c, j) => (
						<td key={j}>{c}</td>
					))}
				</tr>
			);
		});

		return <tbody className={'td-mobile-cpn-history-table__table__body'}>{rowElements}</tbody>;
	};

	return (
		<div className="td-mobile-cpn-history-table">
			<table className="td-mobile-cpn-history-table__table">{renderBody(tableData)}</table>
			{!isEmptyTable && (
				<PaginationMobile
					forcePage={pageIndex - 1}
					toPage={page => {
						setPageIndex(page);
					}}
					pageCount={nextPageExists ? pageIndex + 1 : undefined}
					nextPageExists={nextPageExists}
				/>
			)}
		</div>
	);
};

export { HistoryTable };
