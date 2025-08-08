import FailPNG from 'assets/images/wallets/withdraw/fail.webp';
import successPNG from 'assets/images/wallets/withdraw/waitingApproval.webp';
import WarningPNG from 'assets/images/wallets/withdraw/warning.webp';
import { NewModal } from 'components';
import { WalletStepColumn } from 'containers';
import { useAllChildCurrenciesFetch } from 'hooks';
import { useCurrenciesFetch } from 'hooks/useCurrenciesFetch';
import useFetchChildCurrency from 'hooks/useFetchChildCurrency';
import { useWalletsFetch } from 'hooks/useWalletsFetch';
import { upperCase } from 'lodash';
import { WithdrawAddress, WithdrawInfo } from 'mobile/containers';
import {
    selectChildCurrencies,
    selectCurrecyIdWalletsObj,
    selectETHFee,
    selectUserInfo,
    selectWallets,
    selectWithdrawProcess,
    walletsAddressFetch,
    walletsWithdrawCcyData,
    walletsWithdrawLimitFetch,
} from 'modules';
import React, { useCallback } from 'react';
import { ProgressBar } from 'react-bootstrap';
import { FormattedMessage, useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router';
import appRouter from 'routes/AppRoute';

const BackSVG = (
    <svg width='18' height='12' viewBox='0 0 18 12' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path d='M18 5H3.83L7.41 1.41L6 0L0 6L6 12L7.41 10.59L3.83 7H18V5Z' fill='#677185' />
    </svg>
);
const HistorySVG = (
    <svg width='18' height='18' viewBox='0 0 18 18' fill='none' xmlns='http://www.w3.org/2000/svg'>
        <path
            d='M18 7.12H11.22L13.96 4.3C11.23 1.6 6.81 1.5 4.08 4.2C1.35 6.91 1.35 11.28 4.08 13.99C6.81 16.7 11.23 16.7 13.96 13.99C15.32 12.65 16 11.08 16 9.1H18C18 11.08 17.12 13.65 15.36 15.39C11.85 18.87 6.15 18.87 2.64 15.39C-0.859996 11.92 -0.889996 6.28 2.62 2.81C6.13 -0.66 11.76 -0.66 15.27 2.81L18 0V7.12ZM9.5 5V9.25L13 11.33L12.28 12.54L8 10V5H9.5Z'
            fill='var(--primary)'
        />
    </svg>
);

const WithdrawSubHeader = props => {
    const history = useHistory();
    const intl = useIntl();

    return (
        <div className='td-mobile-screen-withdraw__header'>
            <div
                className='td-mobile-screen-withdraw__header__back'
                onClick={() => history.goBack()}
            >
                {BackSVG}
            </div>
            <h3 className='td-mobile-screen-withdraw__header__title'>
                {intl.formatMessage({ id: 'page.body.wallets.tabs.withdraw' })}
            </h3>
        </div>
    );
};

const WithdrawBody = (props: { currency: string }) => {
    const dispatch = useDispatch();
    const { currency } = props;
    const { currency: currency_id } = useParams<{ currency: string }>();
    const intl = useIntl();
    const DEFAULT_NETWORK = 'default';
    const [currentNetwork, setCurrentNetwork] = React.useState(DEFAULT_NETWORK);
    const [modalState, setModalState] = React.useState<boolean>(false);
    const walletObj = useSelector(selectCurrecyIdWalletsObj);
    const childs = useSelector(selectChildCurrencies);
    const wallets = useSelector(selectWallets) || [];
    const user = useSelector(selectUserInfo);
    const ethFee = useSelector(selectETHFee);
    const withdrawProcessPercent = useSelector(selectWithdrawProcess);

    const listCurrenciesWallets = childs.map(currency => {
        return {
            ...currency,
            wallet: walletObj[currency.id],
        };
    });

    const handleStateModal = useCallback(() => {
        setModalState(!modalState);
    }, [modalState]);

    const handleChangeNetwork = useCallback(
        (networdId: string) => {
            setCurrentNetwork(networdId);
            handleStateModal();
        },
        [modalState, currentNetwork],
    );

    const handleClose = React.useCallback(() => {
        dispatch(
            walletsWithdrawCcyData({
                withdrawProcess: 10,
                showProcessPopup: false,
                isFinish: false,
                reason: '',
            }),
        );
    }, []);

    React.useEffect(() => {
        listCurrenciesWallets &&
            listCurrenciesWallets.length > 0 &&
            dispatch(walletsAddressFetch({ currency: listCurrenciesWallets[0].id }));
    }, [currency, dispatch]);

    React.useEffect(() => {
        dispatch(walletsWithdrawLimitFetch());
    }, []);

    const translate = useCallback((id: string) => {
        return intl.formatMessage({ id });
    }, []);

    const currentWalletsOpinion = React.useMemo(
        () =>
            listCurrenciesWallets.find(item => {
                return item?.id === currentNetwork;
            }),
        [listCurrenciesWallets, currentNetwork],
    );

    const getColorProcess = (percent: number) => {
        switch (percent) {
            case 30:
                return 'info';
            case 80:
                return 'warning';
            case 100:
                return 'success';
            default:
                return 'danger';
        }
    };

    const renderModalBody = () => {
        if (withdrawProcessPercent.isFinish) {
            if (withdrawProcessPercent.status && withdrawProcessPercent.status === 'success') {
                return (
                    <>
                        <div className='text-center'>
                            <div>
                                <img src={successPNG} className='m-auto' style={{ width: 90 }} />
                            </div>
                            <div className='mt-3' style={{ fontSize: "var(--fs-subtitle)", color: "var(--system-text-white-color)" }}>
                                {upperCase(translate('withdraw.awaitingApproval.note1'))}
                            </div>
                            <div className='mt-2 mb-2' style={{ fontSize: 'var(--fs-text)' }}>
                                {translate('withdraw.awaitingApproval.note2')}
                            </div>
                        </div>

                        <div className='d-flex mt-3' style={{ justifyContent: 'space-around' }}>
                            <button
                                style={{
                                    background: 'var(--button-grey-background-color)',
                                    width: '45%',
                                    fontSize: 'var(--fs-text)',
                                    fontWeight: 600,
                                    borderRadius: 12,
                                    padding: '10px 0',
                                }}
                                className='btn btn-primary mt-3'
                                onClick={handleClose}
                            >
                                {translate('page.body.plugins.wallet.withdraw.body.close')}
                            </button>
                            <button
                                style={{
                                    background: 'var(--main-color)',
                                    width: '45%',
                                    fontSize: 'var(--fs-text)',
                                    fontWeight: 600,
                                    padding: '10px 0',
                                    borderRadius: 12,
                                }}
                                className='btn btn-primary mt-3'
                                onClick={() => {
                                    handleClose();
                                    appRouter.redirectTo('/wallets/history?action=withdraw');
                                }}
                            >
                                {translate('stake.detail.title.unStakeHistory')}
                            </button>
                        </div>
                    </>
                );
            } else {
                return (
                    <div>
                        <div className='text-center'>
                            <img
                                style={{ display: 'block', margin: 'auto' }}
                                width='80px'
                                src={FailPNG}
                                alt='fail'
                            />
                            <div className='mt-3' style={{ fontSize: "var(--fs-subtitle)", color: "var(--system-text-white-color)" }}>
                                {upperCase(translate('page.body.plugins.wallet.withdraw.body.fail'))}
                            </div>
                            <div className='mt-2 mb-2' style={{ fontSize: 'var(--fs-text)' }}>
                                {withdrawProcessPercent.reason}
                            </div>
                        </div>
                        <div className='text-center'>
                            <button
                                style={{
                                    background: 'var(--main-color)',
                                    width: '45%',
                                    fontSize: 'var(--fs-text)',
                                    fontWeight: 600,
                                    padding: '10px 0',
                                    borderRadius: 12,
                                }}
                                onClick={handleClose}
                                className='btn btn-primary mt-3'
                            >
                                {intl.formatMessage({
                                    id: 'page.body.plugins.wallet.withdraw.body.close',
                                })}
                            </button>
                        </div>
                    </div>
                );
            }
        } else {
            return (
                <div>
                    <div className='text-center'>
                        <img width='70px' src={WarningPNG} alt='warning' />
                        <div className='mt-3' style={{ fontSize: "var(--fs-subtitle)", color: "var(--system-text-white-color)" }}>
                            {upperCase(translate('page.body.plugins.wallet.withdraw.header.process'))}
                        </div>
                        <div className='mt-3 mb-4' style={{ fontSize: 'var(--fs-text)' }}>
                            {intl.formatMessage({
                                id: 'page.body.plugins.wallet.withdraw.body.warning',
                            })}
                        </div>
                    </div>
                    <div className='mt-3'>
                        <ProgressBar
                            style={{
                                height: '25px',
                                background: 'var(--main-background-color)',
                                fontSize: '1rem',
                                borderRadius: '100px',
                            }}
                            striped
                            variant={getColorProcess(withdrawProcessPercent.percent)}
                            animated
                            now={withdrawProcessPercent.percent}
                            label={`${withdrawProcessPercent.percent}%`}
                        />
                    </div>
                </div>
            );
        }
    };

    return (
        <div id='mobile-withdraw-screen'>
            <div className='withdraw-wrapper td-mobile-screen-withdraw__body'>
                <div className='withdraw-container'>
                    <div className='col-md-7 p-0 d-flex'>
                        <WalletStepColumn activeStep={1} />
                        <div style={{ flexGrow: 1, minHeight: 600 }}>
                            <WithdrawInfo wallets={wallets} currency_id={currency.toLowerCase()} />
                            <div className='col-md-10 p-0 withdraw-container__address'>
                                <WithdrawAddress
                                    user={user}
                                    currency_id={currency_id.toLowerCase()}
                                    wallets={wallets}
                                    ethFee={ethFee}
                                    childCurrencies={childs}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div style={{ position: 'fixed', top: '10%', left: '2rem' }}>
					<img
						style={{ cursor: 'pointer' }}
						src="https://img.icons8.com/fluent/48/000000/circled-left.png"
						onClick={() => history.push({ pathname: '/wallets' })}
						alt="Back"
					/>
				</div> */}
                <div>
                    <NewModal
                        type='default'
                        show={withdrawProcessPercent.showWithdrawProcess}
                        onHide={handleClose}
                        titleModal={""}
                        bodyModal={renderModalBody()}
                        className='modal-withdraw'
                    />
                </div>
            </div>
        </div>

        // <div className="td-mobile-screen-withdraw__body">
        // 	<DropdownCoin
        // 		handleStateModal={handleStateModal}
        // 		currentWalletsOpinion={currentWalletsOpinion}
        // 		title={intl.formatMessage({ id: 'page.body.wallets.tabs.withdraw.selectTitle' })}
        // 	/>
        // 	{currentWalletsOpinion ? null : (
        // 		<div
        // 			className="td-mobile-screen-withdraw__body__title  position-relative mt-[23px] col-12 d-flex justify-content-center algin-items-center"
        // 			style={{
        // 				lineHeight: 2,
        // 			}}
        // 		>
        // 			<p className="pr-5">{translate('page.body.wallet.withdraw.description')}</p>
        // 		</div>
        // 	)}
        // 	<div className="td-mobile-screen-withdraw__body__form">
        // 		{currentWalletsOpinion && (
        // 			<WalletWithdrawBody
        // 				parentCurrency={listCurrenciesWallets[0]}
        // 				currency={currentWalletsOpinion}
        // 				wallet={currentWalletsOpinion?.wallet}
        // 			/>
        // 		)}
        // 	</div>
        // 	<CoinModal
        // 		title={intl.formatMessage({ id: 'page.body.wallets.tabs.withdraw.selectTitle' })}
        // 		isOpen={modalState}
        // 		onToggle={handleStateModal}
        // 		currencies={listCurrenciesWallets}
        // 		currentNetwork={currentNetwork}
        // 		onChangeNetwork={handleChangeNetwork}
        // 	/>
        // </div>
    );
};

export const WithdrawMobileScreen = React.memo(() => {
    const { currency = '' } = useParams<{ currency: string }>();

    // hooks
    useCurrenciesFetch();
    useFetchChildCurrency(currency);
    useAllChildCurrenciesFetch();
    useWalletsFetch();

    return (
        <div className='td-mobile-screen-withdraw'>
            <WithdrawSubHeader currency={currency} />
            <WithdrawBody currency={currency} />
        </div>
    );
});
