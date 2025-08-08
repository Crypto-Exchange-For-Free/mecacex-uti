import { LightBulbTip } from 'assets/icons';
import { Blur, DepositFiat, QRCode } from 'components';
import { LoadingGif } from 'components/LoadingGif';
import { WalletStepColumn } from 'containers';
import { copy, formatCCYAddress } from 'helpers';
import { getDepositInfo } from 'helpers/getDepositInfo';
import { useWalletsFetch } from 'hooks';
import { useCurrenciesFetch } from 'hooks/useCurrenciesFetch';
import useFetchChildCurrency from 'hooks/useFetchChildCurrency';
import { useTranslate } from 'hooks/useTranslate';
import { isEqual } from 'lodash';
import { DepositAddress, DepositInfo } from 'mobile/containers';
import {
	ChildCurrency,
	Wallet,
	alertPush,
	selectChildCurrencies,
	selectCurrecyIdWalletsObj,
	selectUserInfo,
	selectWalletAddress,
	selectWalletAddressLoading,
	walletsAddressFetch,
	walletsFetch,
} from 'modules';
import React, { useCallback, useMemo, useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router';

const BackSVG = React.memo(() => (
	<svg width="18" height="12" viewBox="0 0 18 12" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path d="M18 5H3.83L7.41 1.41L6 0L0 6L6 12L7.41 10.59L3.83 7H18V5Z" fill="#677185" />
	</svg>
));

const DepositSubHeader = React.memo(() => {
	const history = useHistory();
	const intl = useIntl();

	return (
		<div className="td-mobile-screen-deposit__header">
			<div className="td-mobile-screen-deposit__header__back" onClick={() => history.goBack()}>
				<BackSVG />
			</div>
			<h3 className="td-mobile-screen-deposit__header__title">
				{intl.formatMessage({ id: 'page.body.wallets.tabs.deposit' })}
			</h3>
		</div>
	);
});

const QR_SIZE = 118;
const size = QR_SIZE;

const Loading = React.memo(() => (
	<div className="react-tabs__loading">
		<LoadingGif alt="loading" />
	</div>
));

const TabBody = React.memo((props: { currency: ChildCurrency; wallet: Wallet; depositEnabled: boolean }) => {
	const { currency, wallet, depositEnabled } = props;
	const intl = useIntl();
	const user = useSelector(selectUserInfo);
	const selectedWalletAddress = useSelector(selectWalletAddress);
	const walletLoading = useSelector(selectWalletAddressLoading);

	const dispatch = useDispatch();

	const handleGenerateAddress = useCallback(() => {
		if (!wallet.address && wallet.type !== 'fiat') {
			dispatch(walletsAddressFetch({ currency: currency?.id }));
			dispatch(walletsFetch());
		}
	}, [currency, wallet.address, wallet.type]);

	React.useEffect(() => {
		handleGenerateAddress();
	}, []);

	const walletAddress = useMemo(() => formatCCYAddress(wallet.currency, selectedWalletAddress), [
		wallet,
		selectedWalletAddress,
	]);
	const title = useMemo(() => intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.fiat.message1' }), [intl]);
	const description = useMemo(() => intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.fiat.message2' }), [intl]);

	const doCopy = useCallback(() => {
		copy(`copy_deposit_${currency}`);
		if (walletAddress) {
			dispatch(
				alertPush({
					message: ['page.body.wallets.tabs.deposit.ccy.message.success'],
					type: 'success',
				}),
			);
		}
	}, [walletAddress, currency]);

	if (walletLoading) {
		return (
			<div className="d-flex justify-content-center">
				<Loading />
			</div>
		);
	}

	if (!selectedWalletAddress || !depositEnabled) {
		return (
			<div className="position-relative tab-body">
				<div className="deposit-disabled">
					<Blur text={intl.formatMessage({ id: 'page.depositAddress.deposit.disabled' })} />
				</div>
			</div>
		);
	}

	if (!wallet) {
		return null;
	}

	if (wallet && wallet.type === 'coin') {
		return (
			<div className="position-relative tab-body mr-3 ml-3" hidden={!walletAddress}>
				<div className="py-3 d-flex flew-row justify-content-between align-items-center">
					<div>
						<DepositNotes currency={currency} />
					</div>
					<div>
						<QRCode dimensions={size} data={walletAddress} />
					</div>
				</div>
				<div className="py-3 deposit-address">
					<div className="deposit-address__title">
						{intl.formatMessage({ id: 'page.mobile.wallet.deposit.generate' })}
					</div>
					<input readOnly id={`copy_deposit_${currency}`} className="deposit-address__text" value={walletAddress} />

					<div className="d-flex justify-content-center">
						<button onClick={doCopy} className="deposit-address__copy-btn mt-3">
							{intl.formatMessage({ id: 'page.mobile.copy.text' })}
						</button>
					</div>
				</div>
			</div>
		);
	}

	return <DepositFiat title={title} description={description} uid={user ? user.uid : ''} />;
});

function DepositTips({currency}) {
    const { currency_id } = useParams<{ currency_id: string }>();
    const translate = useTranslate();
    const textInfo = getDepositInfo(Number(currency?.min_deposit_amount), Number(currency?.deposit_fee), currency_id);

    return (
        <div className="mt-3 td-mobile-screen-deposit__body deposit-info-tip">
            <div className="col-12">
                <div className="d-flex align-items-center">
                    <LightBulbTip className="deposit-info-tip__icon" />
                    <span className="ml-2 deposit-info-tip__title">{translate('page.body.wallet.tips')}: </span>
                </div>
                <div className="ml-2 mt-2 deposit-info-tip__list">
                    {/* <p>{textConfirmation}</p> */}
                    <div className='deposit-info-tip__list__item'>
                        <div className='deposit-info-tip__list__item__label'>
                            {translate('page.body.wallets.tabs.deposit.ccy.message.mindeposit.noArgs')}:
                        </div>
                        <div className='deposit-info-tip__list__item__value'>
                            {textInfo.min_deposit_amount}
                            <span className='deposit-info-tip__list__item__value__unit'> {textInfo.currency}</span>
                        </div>
                    </div>
                    <div className='deposit-info-tip__list__item'>
                        <div className='deposit-info-tip__list__item__label'>
                            {translate('page.body.wallets.tabs.deposit.ccy.message.confirmation.noArgs')}:
                        </div>
                        <div className='deposit-info-tip__list__item__value'>
                            {currency?.min_confirmations ?? '-'}
                            <span className='deposit-info-tip__list__item__value__unit'> Block Network</span>
                        </div>
                    </div>
                    <div className='deposit-info-tip__list__item'>
                        <div className='deposit-info-tip__list__item__label'>
                            {translate('page.body.wallets.tabs.deposit.ccy.message.depositfee.noArgs')}:
                        </div>
                        <div className='deposit-info-tip__list__item__value'>
                            {textInfo.deposit_fee}
                            <span className='deposit-info-tip__list__item__value__unit'> {textInfo.unit}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

const DepositBody = React.memo(() => {
	const dispatch = useDispatch();
	const translate = useTranslate();
	const walletObj = useSelector(selectCurrecyIdWalletsObj);
	const childs = useSelector(selectChildCurrencies);
	const DEFAULT_NETWORK = 'default';
	const [currentNetwork, setCurrentNetwork] = React.useState(DEFAULT_NETWORK);
	const [modalState, setModalState] = React.useState<boolean>(false);
	const currencyWallets = useMemo(
		() =>
			childs.map(currency => {
				return {
					...currency,
					wallet: walletObj[currency.id],
				};
			}),
		[childs, walletObj],
	);
    const childCurrencies = useSelector(selectChildCurrencies, isEqual);
    const currency = childCurrencies.find((child) => child.id.toLowerCase() === currentNetwork?.toLowerCase());

	const handleChangeTab = useCallback((currency: string) => {
		dispatch(walletsAddressFetch({ currency }));
	}, []);

	const handleStateModal = () => {
		setModalState(!modalState);
	};

	const handleChangeNetwork = (networdId: string) => {
		setCurrentNetwork(networdId);
		handleStateModal();
	};

	const currentWalletsOpinion = React.useMemo(
		() =>
			currencyWallets.find(item => {
				return item.id === currentNetwork;
			}),
		[currencyWallets, currentNetwork],
	);

	const [stepActive, setStepActive] = useState<number>(1);

	return (
        <>
            <div className="td-mobile-screen-deposit__body">
                <div>
                    <div className="td-mobile-screen-deposit__body__container">
                        <WalletStepColumn activeStep={stepActive}/>
                        <div className="col-md-6 p-0">
                            <DepositInfo currentNetwork={currentNetwork} />
                            <div className="container td-mobile-screen-deposit__body__container__network">
                                <div className="deposit-step-title">
                                    {translate("page.body.wallet.deposit.selectNerwork")}
                                </div>
                                <DepositAddress
                                    defaultNetwork={DEFAULT_NETWORK}
                                    currentNetwork={currentNetwork}
                                    changeNetwork={setCurrentNetwork}
                                    setStepActive={setStepActive}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <DepositTips currency={currency} />
        </>
	);
});

const DepositNotes = React.memo((props: { currency: ChildCurrency }) => {
	const intl = useIntl();
	const {
		currency: { min_deposit_amount, deposit_fee, id, min_confirmations },
	} = props;

	const textInfo = useMemo(() => getDepositInfo(Number(min_deposit_amount), Number(deposit_fee), id), [
		min_deposit_amount,
		deposit_fee,
		id,
	]);

	return (
		<div className="td-mobile-screen-deposit__notes">
			<div className="td-mobile-screen-deposit__notes__body text-white">
				<p>
					{intl.formatMessage(
						{ id: 'page.body.wallets.tabs.deposit.ccy.message.confirmation' },
						{ confirmations: min_confirmations },
					)}
				</p>
				<p>{intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.ccy.message.mindeposit' }, textInfo)}</p>
				<p>{intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.ccy.message.depositfee' }, textInfo)}</p>
				<p>
					<strong style={{ color: '#FF6400' }}>
						{intl.formatMessage({ id: 'page.mobile.wallets.currency.deposit.note.text1' })}
					</strong>
					{intl.formatMessage(
						{ id: 'page.mobile.wallets.currency.deposit.note.text2' },
						{ currency: id?.toUpperCase() },
					)}
				</p>
			</div>
		</div>
	);
});

export const DepositMobileScreen = React.memo(() => {
	const { currency_id = '' } = useParams<{ currency_id: string }>();
	// hooks
	useCurrenciesFetch();
	useFetchChildCurrency(currency_id);
	useWalletsFetch();

	return (
		<div className="td-mobile-screen-deposit">
			<DepositSubHeader />
			<DepositBody />
		</div>
	);
});
