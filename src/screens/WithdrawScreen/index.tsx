import React, { useState } from 'react';
import { ProgressBar } from 'react-bootstrap';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import { WithdrawInfo, WithdrawAddress, WithdrawHistory, WalletStepColumn } from '../../containers';
import { setDocumentTitle } from '../../helpers';
import {
    selectWallets,
    selectUserInfo,
    selectETHFee,
    selectChildCurrencies,
    walletsFetch,
    ethFeeFetch,
    marketsFetch,
    beneficiariesFetch,
    withdrawHistoryFetch,
    walletsWithdrawCcyData,
    selectWithdrawProcess,
    walletsWithdrawLimitFetch,
} from '../../modules';
import WarningPNG from 'assets/images/wallets/withdraw/warning.webp';
import waitingApprovalImage from 'assets/images/wallets/withdraw/waitingApproval.webp';
import FailPNG from 'assets/images/wallets/withdraw/fail.webp';
import { useTranslate } from 'hooks/useTranslate';
import { NewModal } from 'components/NewModal';
import { useAllChildCurrenciesFetch, useCurrenciesFetch } from 'hooks';
import useFetchChildCurrency from 'hooks/useFetchChildCurrency';
import { WalletSideBar } from '../../containers';
import appRouter from 'routes/AppRoute';
import { upperCase } from 'lodash';

const DEFAULT_NETWORK = 'default';
export const WithdrawScreen = () => {
    // intl
    const intl = useIntl();
    const translate = useTranslate();
    setDocumentTitle(intl.formatMessage({ id: 'page.body.wallets.tabs.withdraw' }));

    const { currency_id } = useParams<{ currency_id: string }>();

    const [currentNetwork, setCurrentNetwork] = React.useState(DEFAULT_NETWORK);

    // selectors
    const wallets = useSelector(selectWallets) || [];
    const user = useSelector(selectUserInfo);
    const ethFee = useSelector(selectETHFee);
    const childCurrencies = useSelector(selectChildCurrencies);
    const withdrawProcessPercent = useSelector(selectWithdrawProcess);

    // hooks
    useCurrenciesFetch();
    useAllChildCurrenciesFetch();
    useFetchChildCurrency(currency_id);

    const dispatch = useDispatch();
    const dispatchFetchWallets = React.useCallback(() => dispatch(walletsFetch()), []);
    const dispatchFetchEthFee = React.useCallback(() => dispatch(ethFeeFetch()), []);
    const dispatchFetchMarkets = React.useCallback(() => dispatch(marketsFetch()), [dispatch]);
    const dispatchFetchHistories = React.useCallback(
        () => dispatch(withdrawHistoryFetch({ currency: currency_id })),
        [currency_id],
    );
    const dispatchFetchBeneficiaries = React.useCallback(() => dispatch(beneficiariesFetch()), []);

    const [stepActive, setStepActive] = useState<number>(1);

    // side effects
    React.useEffect(() => {
        dispatchFetchMarkets();
        dispatchFetchWallets();
        dispatchFetchEthFee();
        dispatchFetchHistories();
        dispatchFetchBeneficiaries();
    }, [currency_id]);

    React.useEffect(() => {
        dispatch(walletsWithdrawLimitFetch());
    }, []);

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

    const renderBody = () => {
        if (withdrawProcessPercent.isFinish) {
            if (withdrawProcessPercent.status && withdrawProcessPercent.status === 'success') {
                return (
                    <>
                        <div className='text-center'>
                            <div>
                                <img src={waitingApprovalImage} className='m-auto' style={{ width: 90 }} />
                            </div>
                            <div className='mt-4' style={{ fontSize: "var(--fs-subtitle)", color: "var(--system-text-white-color)" }}>
                                {upperCase(translate('withdraw.awaitingApproval.note1'))}
                            </div>
                            <div className='mt-4 mb-4' style={{ fontSize: 'var(--fs-text)' }}>
                                {translate('withdraw.awaitingApproval.note2')}
                            </div>
                        </div>

                        <div className='d-flex mt-4' style={{ justifyContent: 'space-around' }}>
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
                                    appRouter.redirectTo('/wallets/transaction/withdraw');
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
                            <div className='mt-4' style={{ fontSize: "var(--fs-subtitle)", color: "var(--system-text-white-color)" }}>
                                {upperCase(translate('page.body.plugins.wallet.withdraw.body.fail'))}
                            </div>
                            <div className='mt-4 mb-4' style={{ fontSize: 'var(--fs-text)' }}>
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
                        <img width='100px' src={WarningPNG} alt='warning' />
                        <div className='mt-4' style={{ fontSize: "var(--fs-subtitle)", color: "var(--system-text-white-color)" }}>
                            {upperCase(translate('page.body.plugins.wallet.withdraw.header.process'))}
                        </div>
                        <div className='mt-4 mb-4' style={{ fontSize: 'var(--fs-text)' }}>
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
        <div id='withdraw-screen'>
            <div className='withdraw-wrapper'>
                {/* <div className='withdraw__title'>{translate('page.body.wallet.withdraw')}</div> */}
                <div className='d-flex flex-wrap withdraw-container'>
                    <div className='col-md-8 p-0 d-flex'>
                        <WalletStepColumn activeStep={stepActive} />
                        <div
                            style={{ width: '77.5%', borderRight: '1px solid var(--border-color)' }}
                        >
                            <WithdrawInfo
                                wallets={wallets}
                                currency_id={currency_id.toLowerCase()}
                                currentNetwork={currentNetwork}
                            />
                            <div className='p-0 withdraw-container__address'>
                                <WithdrawAddress
                                    user={user}
                                    currency_id={currency_id.toLowerCase()}
                                    wallets={wallets}
                                    ethFee={ethFee}
                                    childCurrencies={childCurrencies}
                                    setStepActive={setStepActive}
                                    currentNetwork={currentNetwork}
                                    setCurrentNetwork={setCurrentNetwork}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='row'>
                    <div className='col-12'>
                        <WithdrawHistory />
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
                        titleModal={
                            withdrawProcessPercent.isFinish &&
                            withdrawProcessPercent?.status === 'success' ? (
                                translate('withdraw.awaitingApproval')
                            ) : (
                                translate('page.body.plugins.wallet.withdraw.header.process')
                            )
                        }
                        bodyModal={renderBody()}
                        className='modal-withdraw'
                    />
                </div>
            </div>
        </div>
    );
};
