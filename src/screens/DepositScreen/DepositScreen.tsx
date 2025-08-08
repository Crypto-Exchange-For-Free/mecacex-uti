import { WalletSideBar, WalletStepColumn } from 'containers';
import { setDocumentTitle } from 'helpers';
import { useAllChildCurrenciesFetch, useBeneficiariesFetch, useWalletsFetch } from 'hooks';
import useDepositHistoryFetch from 'hooks/useDepositHistoryFetch';
import useFetchChildCurrency from 'hooks/useFetchChildCurrency';
import { useTranslate } from 'hooks/useTranslate';
import React, { useState } from 'react';
import { useParams } from 'react-router';
import { DepositAddress } from '../../containers/Deposit/DepositAddress';
import { DepositHistory } from '../../containers/Deposit/DepositHistory';
import { DepositInfo } from '../../containers/Deposit/DepositInfo';

export const CURRENT_NETWORK_DEFAULT = 'default';

const DepositScreen = React.memo(() => {
    const { currency_id } = useParams<{ currency_id: string }>();
    const translate = useTranslate();
    setDocumentTitle(translate('page.body.wallet.deposit'));
    useWalletsFetch();
    useBeneficiariesFetch();
    useAllChildCurrenciesFetch();
    useFetchChildCurrency(currency_id);
    useDepositHistoryFetch(currency_id);

    const [currentNetwork, setCurrentNetwork] = useState<string>(CURRENT_NETWORK_DEFAULT);

    const [stepActive, setStepActive] = useState<number>(1);

    React.useEffect(() => {
        setCurrentNetwork(CURRENT_NETWORK_DEFAULT);
    }, [currency_id]);

    return (
        <div id='deposit-screen'>
            <div className='deposit-wrapper'>
                {/* <div className='deposit-title'>{translate('page.body.wallet.deposit')}</div> */}
                <div className='d-flex flex-wrap deposit-container'>
                    <div className='col-md-8 p-0 d-flex'>
                        <WalletStepColumn activeStep={stepActive} />
                        <div
                            style={{
                                width: '77.5%',
                                borderRight: '1px solid var(--border-color)',
                                minHeight: 800,
                            }}
                        >
                            <DepositInfo currentNetwork={currentNetwork} />
                            <div className='deposit-container__network'>
                                <div className='deposit-step-title' style={{ marginBottom: 4 }}>
                                    {translate('page.body.wallet.deposit.selectNerwork')}
                                </div>
                                <DepositAddress
                                    defaultNetwork={CURRENT_NETWORK_DEFAULT}
                                    currentNetwork={currentNetwork}
                                    changeNetwork={setCurrentNetwork}
                                    setStepActive={setStepActive}
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <div className='row deposit-history'>
                    <div className='col-12'>
                        <DepositHistory currency_id={currency_id!} />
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
            </div>
        </div>
    );
});

export default DepositScreen;
