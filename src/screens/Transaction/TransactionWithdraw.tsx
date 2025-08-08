import React, { useEffect, useState } from 'react';
import LinkIcon from 'assets/icons/LinkIcon';
import classNames from 'classnames';
import { localeDate, preciseData, setDocumentTitle } from 'helpers';
import { getBlockchainLink } from 'helpers/getBlockchainLink';
import { useCurrenciesFetch } from 'hooks';
import { useTranslate } from 'hooks/useTranslate';
import {
    historyAllFetch,
    selectHistory,
    selectHistoryLoading,
    selectWallets,
} from 'modules';
import { useDispatch, useSelector } from 'react-redux';
import { KeyLanguage } from 'translations';
import { EmptyData } from 'components';
import ReactPaginate from 'react-paginate';
import { WalletSideBar } from 'containers';
import { shortenString } from 'helpers/shortenString';

const NUMBER_ITEM_DISPLAY = 15;

const TransactionWithdraw = () => {
    const translate = useTranslate();
    const dispatch = useDispatch();
    const wallets = useSelector(selectWallets);
    const list = useSelector(selectHistory);
    const fetching = useSelector(selectHistoryLoading);

    const [paginationState, setPaginationState] = useState(0);

    useCurrenciesFetch();

    useEffect(() => {
        setDocumentTitle('Withdraw history');
        dispatch(historyAllFetch({ page: 1, type: 'withdraws', limit: 25 }));
    }, [dispatch]);

    useEffect(() => {
        setPaginationState(0);  // Reset pagination on list update
    }, [list]);

    const renderHeadersTable = () => {
        return [
            translate('page.body.history.deposit.header.date'),
            translate('page.body.history.withdraw.header.address'),
            translate('page.body.history.withdraw.header.currency'),
            translate('page.body.history.withdraw.header.amount'),
            translate('page.body.history.withdraw.header.fee'),
            translate('page.body.history.deposit.header.txid'),
            translate('page.body.history.withdraw.header.status'),
        ].map((headerTable, index) => (
            <th scope='col' key={index}>
                {headerTable}
            </th>
        ));
    };

    const renderTableRow = (item, index) => {
        const { blockchain_txid, created_at, currency, amount, fee, rid } = item;
        const state = translate(`page.body.history.withdraw.content.status.${item.state}` as KeyLanguage);
        const wallet = wallets.find(obj => obj.currency === currency);
        const currencyInfo = wallets && wallets.find(wallet => wallet.currency === currency);
        const addressLink = getBlockchainLink("", currencyInfo, rid);
        const classname = classNames({
            'history-screen__tabs__content__table__body__item-table--succeed': state === 'Succeed',
            'history-screen__tabs__content__table__body__item-table--failed': state === 'Failed',
            'history-screen__tabs__content__table__body__item-table--wait': state === 'Waiting',
        });
        const stateString = state === 'Waiting' || state === 'Confirming' ? 'Wait Confirming' : state;
        const blockChainTxidLink = blockchain_txid ? 
        (<> {shortenString(blockchain_txid, 14, 6)} <a href={getBlockchainLink(blockchain_txid, currencyInfo )} target="_blank" rel="noopener noreferrer"><LinkIcon/></a></>) 
        : "-" 
        return (
            <tr key={index}>
                <td>{localeDate(created_at, 'fullDate')}</td>
                <td>
                    { shortenString(rid, 14, 6)}
                    { <a href={addressLink} target="_blank" rel="noopener noreferrer"><LinkIcon/></a>}	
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

export default TransactionWithdraw;
