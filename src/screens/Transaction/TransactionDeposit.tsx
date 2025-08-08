import React, { useEffect, useState } from 'react';
import LinkIcon from 'assets/icons/LinkIcon';
import classNames from 'classnames';
import { localeDate, preciseData, setDocumentTitle } from 'helpers';
import { getBlockchainLink } from 'helpers/getBlockchainLink';
import { useCurrenciesFetch } from 'hooks';
import { useTranslate } from 'hooks/useTranslate';
import {
    historyAllFetch,
    selectCurrencies,
    selectHistory,
    selectHistoryLoading,
    selectMarkets,
    selectWallets,
} from 'modules';
import { useDispatch, useSelector } from 'react-redux';
import { KeyLanguage } from 'translations';
import { EmptyData } from 'components';
import ReactPaginate from 'react-paginate';
import { WalletSideBar } from 'containers';
import { shortenString } from 'helpers/shortenString';

const NUMBER_ITEM_DISPLAY = 15;

const TransactionDeposit = () => {
    const translate = useTranslate();
    const dispatch = useDispatch();
    const wallets = useSelector(selectWallets);
    const list = useSelector(selectHistory);
    const fetching = useSelector(selectHistoryLoading);

    const [paginationState, setPaginationState] = useState(0);

    useCurrenciesFetch();
    const currencies = useSelector(selectCurrencies);
    useEffect(() => {
        setDocumentTitle('Deposit history');
        dispatch(historyAllFetch({ page: 1, type: 'deposits', limit: 25 }));
    }, [dispatch]);

    useEffect(() => {
        setPaginationState(0); 
    }, [list]);

    const renderHeadersTable = () => {
        return [
            translate( 'page.body.history.deposit.header.date' ),
            translate('page.body.history.deposit.header.txid'),
            translate('page.body.history.deposit.header.currency'),
            translate('page.body.history.deposit.header.amount'),
            translate('page.body.history.deposit.header.status'),
        ].map((headerTable, index) => (
            <th scope='col' key={index}>
                {headerTable}
            </th>
        ));
    };

    const renderTableRow = (item, index) => {
        const { amount, confirmations, created_at, currency, txid } = item;
				const currencyInfo = wallets && wallets.find(wallet => wallet.currency === currency);
				const blockchainLink = getBlockchainLink( txid, currencyInfo );
				const wallet = wallets.find(obj => obj.currency === currency);
				const itemCurrency = currencies && currencies.find(cur => cur.id === currency);
				const minConfirmations = itemCurrency && itemCurrency.min_confirmations;

				const stateValue =
					item.state === 'submitted' && confirmations !== undefined && minConfirmations !== undefined
						? `${confirmations}/${minConfirmations}`
						: translate( `page.body.history.deposit.content.status.${item.state}`  as KeyLanguage);
				const classname = classNames({
					'history-screen__tabs__content__table__body__item-table--succeed':
						stateValue === 'Wait confirmation' || stateValue === 'Succeed',
					'history-screen__tabs__content__table__body__item-table--failed':
						stateValue === 'Rejected by Admin' || stateValue === 'Rejected by System',
				});

				return (
					<tr key={index}>
							<td>{localeDate(created_at, 'fullDate')}</td>
						<td>
							{ shortenString(txid, 16, 8)}
							{!!(txid)&& <a href={blockchainLink} target="_blank" rel="noopener noreferrer"><LinkIcon/></a>	}
						</td>
					
						<td>{currency && currency.toUpperCase()}</td>
						<td>{wallet && preciseData(amount, wallet.fixed)}</td>
						<td className={classname}>{stateValue}</td>
					</tr>
				);
    };

    const renderTable = () => {
        const bodyTable = list
            .slice(
                paginationState * NUMBER_ITEM_DISPLAY,
                paginationState * NUMBER_ITEM_DISPLAY + NUMBER_ITEM_DISPLAY,
            )
            .map((item, index) => renderTableRow(item, index));

        const emptyData = list.length === 0 && (
            <div className='text-center history-screen__tabs__content__table pb-5'>
                <EmptyData text={translate('page.transaction.table.empty')} />
            </div>
        );

        return fetching ? (
            <div className='d-flex justify-content-center mt-5 mb-5'>
                <div className='spinner-border text-success spinner-loading' role='status'></div>
            </div>
        ) : (
            <div>
                <table className='history-screen__tabs__content__table'>
                    <thead className='history-screen__tabs__content__table__header'>
                        <tr>{renderHeadersTable()}</tr>
                    </thead>
                    <tbody className='history-screen__tabs__content__table__body'>{bodyTable}</tbody>
                </table>
                {emptyData}
            </div>
        );
    };

    const handlePageClick = (selectedItem: { selected: number }) => {
        setPaginationState(selectedItem.selected);
    };

    const renderPagination = list.length > 0 && (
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

    return (
		
		<div className='transaction-screen'>
		<div className='history-screen-layout'>
            <div className='history-screen history-screen-container'>
                <div className='history-screen__tabs'>
                    <div className='history-screen__tabs__content'>{renderTable()}</div>
                    <div className='history-screen__tabs__content__pagination w-100 d-flex justify-content-center'>
                        {renderPagination}
                    </div>
                </div>
            </div>
        </div>
	</div>
		
        
    );
};

export default TransactionDeposit;
