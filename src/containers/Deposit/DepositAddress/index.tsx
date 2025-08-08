import { LockIcon } from 'assets/images/LockIcon';
import { DepositBody } from 'components/DepositBody';
import SelectStyles from 'configs/walletSelectStyle';
import { useTranslate } from 'hooks/useTranslate';
import { selectUserInfo } from 'modules';
import { walletsAddressFetch, walletsFetch } from 'modules/user/wallets/actions';
import {
    selectChildCurrencies,
    selectChildCurrenciesLoading,
    selectCurrecyIdWalletsObj,
} from 'modules/user/wallets/selectors';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import Select from 'react-select';
import appRouter from 'routes/AppRoute';
import { DepositLoading } from './loading';

interface DepositAddressProps {
    currentNetwork: string;
    changeNetwork: (selectedCurrencyID: string) => void;
    defaultNetwork?: string;
    setStepActive?: (prevState: number) => void;
}

const DepositAddressNote = React.memo((props: { currency: string }) => {
    const translate = useTranslate();

    return (
        <div className='col-12 d-flex justify-content-between deposit-address-note'>
            <p className='pr-5'>
                <strong>
                    {translate('page.body.wallet.deposit.note.title', {
                        network_id: props?.currency?.toUpperCase(),
                    })}
                </strong>
                <br />
                <span>
                    {translate('page.body.wallet.deposit.note.description', {
                        network_id: props?.currency?.toUpperCase(),
                    })}
                </span>
            </p>
        </div>
    );
});

export const DepositAddress: React.FC<DepositAddressProps> = React.memo(
    (props: DepositAddressProps) => {
        const { currentNetwork, changeNetwork, defaultNetwork, setStepActive } = props;
        const { currency_id } = useParams<{ currency_id: string }>();

        const translate = useTranslate();
        const dispatch = useDispatch();
        const intl = useIntl();
        const selectRef = React.useRef<Select | null>(null);
        const user = useSelector(selectUserInfo);

        const isFetchChildCurrenciesLoading = useSelector(selectChildCurrenciesLoading);
        const childCurrencies = useSelector(selectChildCurrencies);
        const walletObj = useSelector(selectCurrecyIdWalletsObj) || {};

        const [generateAddressTriggered, setGenerateAddressTriggered] = React.useState(false);

        const currencyWallets = React.useMemo(
            () =>
                childCurrencies.map(childCurrency => {
                    return {
                        ...childCurrency,
                        wallet: walletObj[childCurrency.id],
                    };
                }),
            [childCurrencies, walletObj],
        );

        const mainWallet = React.useMemo(() => currencyWallets[0], [currencyWallets, currency_id]);

        const isDisabled = React.useMemo(
            () =>
                !mainWallet?.deposit_enabled &&
                childCurrencies.every(childCurrency => !childCurrency.deposit_enabled),
            [childCurrencies],
        );

        const isAccountActivated = React.useMemo(
            () => mainWallet?.wallet?.type === 'fiat' || Boolean(mainWallet?.wallet?.balance),
            [mainWallet],
        );

        const handleGenerateAddress = React.useCallback(
            (wallet: { address?: string; type?: string; currency: string }) => {
                if (!wallet.address && wallet.type !== 'fiat') {
                    dispatch(walletsAddressFetch({ currency: wallet.currency, retry: false }));
                    dispatch(walletsFetch());
                    setGenerateAddressTriggered(true);
                }
            },
            [],
        );

        const options = React.useMemo(
            () =>
                currencyWallets.map(item => {
                    return {
                        value: item.id,
                        label: `${item.blockchain_name} ${
                            item.deposit_enabled
                                ? ''
                                : `- ${intl.formatMessage({
                                      id: 'page.body.wallets.tabs.deposit.content.closed',
                                  })}`
                        }`,
                    };
                }),
            [currencyWallets],
        );

        const currentWalletObj = React.useMemo(
            () =>
                currencyWallets.find(item => {
                    return item.id === currentNetwork;
                }),
            [currencyWallets, currentNetwork],
        );

        const isCheckdepositAddress: boolean = React.useMemo(() => {
            return Boolean(currentWalletObj) && !Boolean(currentWalletObj?.wallet.depositAddress);
        }, [currentWalletObj]);

        React.useEffect(() => {
            if (isCheckdepositAddress) {
                handleGenerateAddress({
                    address: currentWalletObj?.wallet.address,
                    type: currentWalletObj?.wallet.type,
                    currency: currentWalletObj?.wallet.currency || '',
                });
            }
        }, [isCheckdepositAddress, currentNetwork]);
        const redirectToEnable2fa = () => appRouter.redirectToEnable2Fa(user.otp);
        const renderOtpDisabled = () => {
            return (
                <React.Fragment>
                    <p className='pg-wallet__enable-2fa-message'>
                        {intl.formatMessage({
                            id: 'page.body.wallets.tabs.deposit.content.enable2fa',
                        })}
                    </p>
                    <Button
                        style={{
                            background: 'var(--primary)',
                            borderRadius: '23.5px',
                            color: 'rgb(var(--rgb-body-profile-background-color))',
                            fontWeight: 700,
                        }}
                        block={true}
                        onClick={redirectToEnable2fa}
                        size='lg'
                        variant='primary'
                    >
                        {translate('page.body.wallets.tabs.deposit.content.enable2faButton')}
                    </Button>
                </React.Fragment>
            );
        };
        const renderDepositContent = () => {
            return (
                <div className='content'>
                    <DepositLoading show={isFetchChildCurrenciesLoading} />
                    <div className='deposit-step-title' style={{ marginTop: 81 }}>
                        {translate('page.body.wallet.deposit.depositDetails')}
                    </div>
                    {currentWalletObj &&
                        (user?.otp ? (
                            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
                                {currentWalletObj?.deposit_enabled ? (
                                    <div className='wallet-deposit-body'>
                                        <DepositBody
                                            currency={currentWalletObj}
                                            wallet={currentWalletObj?.wallet}
                                            isAccountActivated={isAccountActivated}
                                        />
                                        <div className='row mt-5'>
                                            <DepositAddressNote currency={currentWalletObj?.id} />
                                        </div>
                                    </div>
                                ) : (
                                    <div className='blur-disabled'>
                                        <LockIcon className='pg-blur__content__icon' />
                                        {intl.formatMessage({
                                            id: 'page.depositAddress.deposit.disabled',
                                        })}
                                    </div>
                                )}
                            </div>
                        ) : (
                            renderOtpDisabled()
                        ))}
                </div>
            );
        };
        return (
            <div id='deposit-address'>
                <div
                    className='d-flex flex-column justify-content-between h-100'
                    style={{ borderRadius: '5px', height: '100%' }}
                >
                    <div>
                        {/* <div className="row">
						<div className="col-12 d-flex justify-content-between">
							<h4>{translate('page.body.wallet.depositNetwork')}</h4>
							<a
								href="https://fcex.gitbook.io/docs/beginners-guide/how-do-i-deposit-coins"
								style={{ textDecoration: 'none' }}
								target="blank"
							>
								{translate('page.body.wallet.deposit.tutorial')}
							</a>
						</div>
					</div> */}
                        <div>
                            <div style={{ width: '100%' }}>
                                <div className='react-dropdown'>
                                    <div className='deposit-address__select-container'>
                                        <Select
                                            ref={selectRef}
                                            autoFocus
                                            backspaceRemovesValue={false}
                                            isClearable={false}
                                            options={options}
                                            styles={SelectStyles}
                                            placeholder={`${translate(
                                                'page.body.wallet.deposit.selectTitle',
                                            )}`}
                                            value={
                                                options.find(
                                                    option => option.value === currentNetwork,
                                                ) || ''
                                            }
                                            onChange={selectedOption => {
                                                changeNetwork(selectedOption.value);
                                                selectRef.current.blur();
                                                setStepActive && setStepActive(2);
                                            }}
                                            tabSelectsValue={false}
                                            className={`react-dropdown ${
                                                currentNetwork !== 'default'
                                                    ? 'react-dropdown--active'
                                                    : ''
                                            }`}
                                        />
                                    </div>
                                </div>
                                {/* {!currentWalletObj && (
								<div
									className="position-relative  col-12 d-flex justify-content-center algin-items-center"
									style={{
										lineHeight: 2,
									}}
								>
									<p className="pr-5">{translate('page.body.wallet.withdraw.description')}</p>
								</div>
							)} */}
                                {renderDepositContent()}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    },
);
