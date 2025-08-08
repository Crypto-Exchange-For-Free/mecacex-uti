import { useTranslate } from 'hooks/useTranslate';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { NewModal, ReactTable } from 'components';
import _toLower from 'lodash/toLower';
import _toUpper from 'lodash/toUpper';

import NP from 'number-precision';
import { BsSearch } from 'react-icons/bs';
import { CompetitionAwardEarn, fetchCompetitionAwardEarn, selectCompetitionAwardEarn } from 'modules/plugins/competition/awardEarn';
import { Button } from 'antd';
import { formatNumber } from 'helpers';
import { getCurrencyPrecision } from 'helpers/getCurrencyPrecision';
import { selectCurrencies } from 'modules';
import { fetchCompetitionTransferAward, fetchCompetitionTransferAwardHistory } from 'modules/plugins/competition/transfer/actions';
import { selectCompetitionAwardTransfer } from 'modules/plugins/competition/transfer/selectors';
import formatDateAndTime from 'helpers/formatDateAndTime';

NP.enableBoundaryChecking(false); // default param is true

export const EarnWalletListScreen = () => {
	const [searchInputState, setSearchInputState] = React.useState('');
	const translate = useTranslate();
	const dispatch = useDispatch();
	const { payload: earnData, loading } = useSelector(selectCompetitionAwardEarn);
	const currencies = useSelector(selectCurrencies)
	const [isShowTransfer, setIsShowTransfer] = useState(false);
	const [activeTransfer, setActiveTransfer] = useState<CompetitionAwardEarn>();
	const { loading: loadingTransfer } = useSelector(selectCompetitionAwardTransfer);
	const { history, historyLoading } = useSelector(selectCompetitionAwardTransfer);
	const handleCloseModal = () => {
		setIsShowTransfer(false);
		setActiveTransfer(undefined)
	}
	const handleOpenModal = (activeItem: CompetitionAwardEarn) => {
		setIsShowTransfer(true);
		setActiveTransfer(activeItem);
	}
	useEffect(() => {
		dispatch(fetchCompetitionAwardEarn())
		dispatch(fetchCompetitionTransferAwardHistory())
	}, [])
	//close modal transfer when call api transfer award done
	useEffect(() => {
		if (!loadingTransfer) {
			handleCloseModal()
		}
	}, [loadingTransfer])

	const columns = [
		{ Header: translate('page.new.competition.transfer.table.head.competition'), accessor: 'competition' },
		{ Header: translate("page.new.competition.transfer.table.head.rank"), accessor: 'rank' },
		{ Header: translate("page.new.competition.transfer.table.head.prize"), accessor: 'prize' },
		{ Header: translate("page.new.competition.transfer.table.head.state"), accessor: 'state' },
		{ Header: translate("page.new.competition.transfer.table.head.updatedAt"), accessor: 'updatedAt' },
		{ Header: translate('page.body.wallets.table.action'), accessor: 'action' },
	];


	const tableData =
		earnData
			.filter((item) => item.awardCurrency.toLowerCase().includes(searchInputState.toLowerCase()))
			.map((item) => {
				const state = !!item.isSent ? translate("page.new.competition.transfer.table.head.state.received") : translate("page.new.competition.transfer.table.head.state.calculating");
				const historyItem = history.find((historyItem) => historyItem.competitionId === item.competitionId + "");
				const isDisabled = Number(item.isSent) === 0 || !!historyItem;
				const stateStyleByState = item.isSent ? "text-success" : "text-warning";
				return {
					competition: <span>{item.competitionId}</span>,
					rank: <span>{item.rank}</span>,
					prize: <span>{formatNumber(item.prize, getCurrencyPrecision(currencies, item.awardCurrency))} {item.awardCurrency.toUpperCase()}</span>,
					state: <span className={stateStyleByState}>{state}</span>,
					updatedAt: <span>{formatDateAndTime(item.updatedAt)}</span>,
					action: <Button className='deposit-button' disabled={isDisabled} onClick={() => handleOpenModal(item)}>{translate("page.new.competition.transfer.table.head.transfer")}</Button>
				}
			})

	const renderWalletListTable = () => {
		return <ReactTable isLoading={loading || historyLoading} columns={columns} data={tableData} />;
	};
	const handleConfirmTransfer = () => {
		dispatch(fetchCompetitionTransferAward(activeTransfer?.competitionId as string))
	}
	const renderModalTransfer = () => {
		return (
			<NewModal
				type='confirm'
				show={isShowTransfer}
				titleModal={"Trasnfer competition awards"}
				bodyModal={
					<div className='wallet-container-earn-list_modal__body'>
						<p>{translate("page.new.competition.transfer.modal.body")}</p>
						<p>
							{translate("page.new.competition.transfer.table.head.prize")}:{" "}
							{formatNumber(
								activeTransfer?.prize,
								getCurrencyPrecision(currencies, activeTransfer?.awardCurrency as string)
							)}{" "}
							{activeTransfer?.awardCurrency.toUpperCase()}
						</p>
						<div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px' }}>
							<Button className='wallet-container-earn-list_modal__body__button--cancel' onClick={handleCloseModal}>Cancel</Button>
							<Button loading={loadingTransfer} disabled={loadingTransfer} className='wallet-container-earn-list_modal__body__button--ok' onClick={handleConfirmTransfer}>OK</Button>
						</div>
					</div>
				}
				onHide={handleCloseModal}

			/>
		)
	};

	const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setSearchInputState(_toUpper(e.target.value));

	return (
		<div style={{ height: "100vh", backgroundColor: "var(--body-background-color)", borderLeft: "1px solid #222530" }} className="wallet-container-earn-list">
			{renderModalTransfer()}
			<div className="wallet-container-earn-list-header">
				<div className="search-wrapper">
					<div className="search-wrapper-icon">
						<BsSearch />
					</div>
					<input
						value={searchInputState}
						onChange={e => onChange(e)}
						className="search-input"
						type="text"
						placeholder={translate('page.body.wallets.search.placeholder')}
					/>
				</div>
			</div>
			<div className="wallet-container-earn-list-item">
				<div className="table-data">{renderWalletListTable()}</div>
			</div>
		</div>
	);
};