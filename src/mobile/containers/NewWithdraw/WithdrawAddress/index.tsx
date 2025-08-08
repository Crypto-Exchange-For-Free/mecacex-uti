import { User } from '@sentry/browser';
import { message } from 'antd';
import { LockIcon } from 'assets/icons';
import { WalletItemProps } from 'components';
import { LoadingGif } from 'components/LoadingGif';
import SelectStyles from 'configs/walletSelectStyle';
import { ModalWithdrawConfirmation, ModalWithdrawSubmit, WithdrawProps } from 'containers';
import { useBeneficiariesFetch, useEthFeeFetch, useGetWalletParentBalance } from 'hooks';
import { useTranslate } from 'hooks/useTranslate';
import _toNumber from 'lodash/toNumber';
import { SelectModal } from 'mobile/components';
import { WithdrawBody } from 'mobile/containers';
import {
    Beneficiary,
    ChildCurrency,
    ETHFee,
    selectChildCurrenciesLoading,
    selectETHFee,
    selectWithdrawLimitRemains,
    Wallet,
    walletsWithdrawCcyFetch,
    withdrawLimitFetchRemains,
} from 'modules';
import { plus } from 'number-precision';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import Select from 'react-select';
import appRouter from 'routes/AppRoute';

interface WithdrawAddressProps {
    currency_id: string;
    wallets: Wallet[];
    user: User;
    ethFee: ETHFee[];
    childCurrencies: ChildCurrency[];
    setStepActive?: (number) => void;
}

const defaultBeneficiary: Beneficiary = {
    id: 0,
    currency: '',
    name: '',
    state: '',
    data: {
        address: '',
    },
};

interface WalletsState {
    otpCode: string;
    amount: string;
    beneficiary: Beneficiary;
    withdrawSubmitModal: boolean;
    withdrawConfirmModal: boolean;
    withdrawCheckModal: boolean;
    bchAddress?: string;
    filteredWallets?: WalletItemProps[] | null;
    tab: string;
    withdrawDone: boolean;
    total: string;
    currentTabIndex: number;
    generateAddressTriggered: boolean;
}

export const WithdrawAddress: React.FC<WithdrawAddressProps> = (props: WithdrawAddressProps) => {
    const { currency_id, wallets, childCurrencies, setStepActive } = props;
    const DEFAULT_NETWORK = 'default';
    const [currentNetwork, setCurrentNetwork] = React.useState(DEFAULT_NETWORK);
    const translate = useTranslate();
    const dispatch = useDispatch();
    const selectRef = React.useRef<Select | null>(null);
    const parentBalance = useGetWalletParentBalance();

    useEthFeeFetch();
    useBeneficiariesFetch();

    // selectors
    const ethFees = useSelector(selectETHFee);
    const isFetchChildCurrenciesLoading = useSelector(selectChildCurrenciesLoading);

    const { payload, loading } = useSelector(selectWithdrawLimitRemains);
    const { remains, limit } = payload;
    React.useEffect(() => {
        if (!loading) dispatch(withdrawLimitFetchRemains());
    }, [currentNetwork]);
    // state
    const [withdrawState, setState] = React.useState<WalletsState>({
        withdrawSubmitModal: false,
        withdrawConfirmModal: false,
        withdrawCheckModal: false,
        otpCode: '',
        amount: '',
        beneficiary: defaultBeneficiary,
        tab: translate({ id: 'page.body.wallets.tabs.withdraw' }),
        withdrawDone: false,
        total: '',
        currentTabIndex: 0,
        generateAddressTriggered: false,
    });

    const translatePass: WithdrawProps['translate'] = params => {
        return translate(params);
    };
    const currencyWallets = childCurrencies.map(childCurrency => {
        return {
            ...childCurrency,
            wallet: wallets.find(item => item.currency === childCurrency.id) || {
                name: '',
                currency: '',
                balance: '',
                type: 'coin',
                address: '',
                fee: 0,
                explorerTransaction: '',
                explorerAddress: '',
                fixed: 0,
            },
        };
    });

    React.useEffect(() => {
        setCurrentNetwork(DEFAULT_NETWORK);
    }, [currency_id]);

    const wallet = wallets.find(item => item.currency === currency_id.toLowerCase()) || {
        name: '',
        currency: '',
        balance: '',
        type: 'coin',
        address: '',
        fee: 0,
        explorerTransaction: '',
        explorerAddress: '',
        fixed: 0,
    };
    const selectedWallet = wallets.find(item => item.currency === currentNetwork.toLowerCase()) || {
        name: '',
        currency: '',
        balance: 0,
        type: 'coin',
        address: '',
        fee: 0,
        explorerTransaction: '',
        explorerAddress: '',
        fixed: 0,
    };
    const currencyFee = ethFees.find(cur => cur.currency_id === currency_id);
    const ethFee = currencyFee ? currencyFee.fee : undefined;
    const selectedWalletFee = selectedWallet ? selectedWallet.fee : wallet.fee;
    const ethWallet = wallets.find(wallet => wallet.currency.toLowerCase() === 'eth');
    const ethBallance = ethWallet ? ethWallet.balance : undefined;
    let confirmationAddress = '';
    if (wallet) {
        confirmationAddress =
            wallet.type === 'fiat'
                ? withdrawState.beneficiary.name
                : withdrawState.beneficiary.data
                ? (withdrawState.beneficiary.data.address as string)
                : '';
    }

    const childCurrenciesIds = childCurrencies.map(child => child.id);
    const child_wallets =
        wallets.filter(wallet => childCurrenciesIds.includes(wallet.currency)) || {};
    const childBalances = child_wallets.map(child => Number(child.balance)) || [];
    const totalChildBalance = childBalances.reduce((x, y) => plus(x, y), 0);
    const totalBalances = plus(_toNumber(wallet.balance) || 0, _toNumber(totalChildBalance) || 0);
    const redirectToEnable2fa = () => appRouter.redirectToEnable2Fa(true);

    const toggleConfirmModal = (
        amount?: string,
        total?: string,
        beneficiary?: Beneficiary,
        otpCode?: string,
        isOpen?: boolean,
    ) => {
        setState({
            ...withdrawState,
            amount: amount || '',
            beneficiary: beneficiary ? beneficiary : defaultBeneficiary,
            otpCode: otpCode ? otpCode : '',
            withdrawConfirmModal:
                isOpen === undefined ? !withdrawState.withdrawConfirmModal : isOpen,
            total: total || '',
            withdrawDone: false,
        });
    };

    const renderOtpDisabled = () => {
        return (
            <React.Fragment>
                <p className='pg-wallet__enable-2fa-message'>
                    {translate({
                        id: 'page.body.wallets.tabs.withdraw.content.enable2fa',
                    })}
                </p>
                <Button
                    className='pg-wallet__enable-2fa-button'
                    block={true}
                    onClick={redirectToEnable2fa}
                    size='lg'
                    variant='primary'
                >
                    {translate({
                        id: 'page.body.wallets.tabs.withdraw.content.enable2faButton',
                    })}
                </Button>
            </React.Fragment>
        );
    };

    const isTwoFactorAuthRequired = (level: number, is2faEnabled: boolean) => {
        return level > 1 || (level === 1 && is2faEnabled);
    };

    const renderWithdrawContent = (wallet: Wallet) => {
        const {
            user: { level, otp },
        } = props;

        const { currency, type, fee } = wallet;

        const fixed = (wallet || { fixed: 0 }).fixed;

        const selectedCurrency = childCurrencies.find(cur => cur.id === currency);
        const minWithdrawAmount =
            selectedCurrency && selectedCurrency.min_withdraw_amount
                ? selectedCurrency.min_withdraw_amount
                : undefined;
        const parentCurrency = childCurrencies.find(currency => currency.id === currency_id);
        const limitWitdraw24h = parentCurrency ? parentCurrency.withdraw_limit_24h : undefined;
        const selected_price = childCurrencies.find(item => item.id === currentNetwork);

        const withdrawProps: WithdrawProps = {
            withdrawDone: withdrawState.withdrawDone,
            currency,
            fee: fee,
            onClick: toggleConfirmModal,
            twoFactorAuthRequired: isTwoFactorAuthRequired(level, otp),
            fixed,
            type,
            withdrawAmountLabel: translate({
                id: 'page.body.wallets.tabs.withdraw.content.amount',
            }),
            withdraw2faLabel: translate({
                id: 'page.body.wallets.tabs.withdraw.content.code2fa',
            }),
            withdrawFeeLabel: translate({
                id: 'page.body.wallets.tabs.withdraw.content.fee',
            }),
            withdrawTotalLabel: translate({
                id: 'page.body.wallets.tabs.withdraw.content.total',
            }),
            withdrawButtonLabel: translate({
                id: 'page.body.wallets.tabs.withdraw.content.button',
            }),
            ethFee,
            ethBallance: ethBallance,
            minWithdrawAmount,
            limitWitdraw24h,
            limitWitdraw24hLabel: 'USDT',
            remains: remains,
            limit: limit,
            price: Number(selected_price?.price) || 0,
            translate: translatePass,
            total_balance: totalBalances,
            parent_balance: parentBalance,
            parent_currency_unit: currency_id,
        };

        return otp ? <WithdrawBody {...withdrawProps} /> : renderOtpDisabled();
    };

    const toggleSubmitModal = () => {
        setState({
            ...withdrawState,
            withdrawSubmitModal: !withdrawState.withdrawSubmitModal,
            withdrawDone: true,
        });
    };

    const handleWithdraw = () => {
        const { otpCode, amount, beneficiary } = withdrawState;

        if (!wallet) {
            return;
        }
        const { currency, fee } = selectedWallet ? selectedWallet : wallet;

        // Withdraw by eth fee
        const { user, ethFee: eth_fee, wallets } = props;
        const ethWallet = wallets.find(wallet => wallet.currency.toLowerCase() === 'eth');
        const ethBallance = ethWallet ? ethWallet.balance : undefined;
        const currencyFee = eth_fee.find(cur => cur.currency_id === currency);

        if (fee === 0) {
            if (!(currencyFee && currencyFee.fee)) {
                message.error(
                    translate({
                        id: 'page.body.wallets.tabs.withdraw.ethFee.message.err.wrong',
                    }),
                );
                return;
            }
            if (!(ethBallance && Number(ethBallance) >= Number(currencyFee.fee))) {
                message.error(
                    translate({
                        id: 'page.body.wallets.tabs.withdraw.ethFee.message.err.notEnough',
                    }),
                );
                return;
            }
        }

        const withdrawRequest = {
            uid: user.uid,
            fee: fee.toString(),
            amount,
            currency: currentNetwork,
            otp: otpCode,
            beneficiary_id: String(beneficiary.id),
        };

        dispatch(walletsWithdrawCcyFetch(withdrawRequest));
        toggleConfirmModal();
    };

    const options = React.useMemo(
        () =>
            currencyWallets.map(item => {
                return {
                    value: item.id,
                    label: `${item.blockchain_name} ${
                        item.withdrawal_enabled
                            ? ''
                            : `- ${translate({
                                  id: 'page.body.wallets.tabs.withdraw.content.closed',
                              })}`
                    }`,
                };
            }),
        [currencyWallets],
    );

    const currentWalletsOpinion = React.useMemo(
        () =>
            currencyWallets.find(item => {
                return item?.id === currentNetwork;
            }),
        [currencyWallets, currentNetwork],
    );

    const [showSelectModal, setShowSelectModal] = React.useState<boolean>(false);
    function toggleSelectModal() {
        setShowSelectModal(!showSelectModal);
    }
    function handleSelect(selectedOption) {
        setCurrentNetwork(selectedOption.value);
        selectRef.current.blur();
        setStepActive && setStepActive(2);
    }

    // table can change
    const renderContent = () => {
        return (
            <div>
                <div className='row withdraw-address'>
                    <div className='col-12'>
                        <div className='d-flex justify-content-between'>
                            <h4 className='withdraw-address__title'>
                                {translate({
                                    id: 'page.body.wallets.tabs.withdraw.netWork',
                                })}
                            </h4>
                        </div>
                        <div className='col-12' style={{ padding: 0, marginTop: 10 }}>
                            <div className='react-dropdown' style={{ position: 'relative' }}>
                                <div
                                    className='mobile-select-modal-trigger'
                                    onClick={() => setShowSelectModal(true)}
                                />
                                <div className='deposit-address__select-container'>
                                    <Select
                                        ref={selectRef}
                                        backspaceRemovesValue={false}
                                        isClearable={false}
                                        options={options}
                                        styles={{
                                            ...SelectStyles,
                                            placeholder: (provided, state) => ({
                                                ...provided,
                                                color: 'rgba(101, 107, 126, 1)',
                                                fontSize: '.875rem',
                                            }),
                                            singleValue: (provided, state) => ({
                                                ...provided,
                                                fontSize: 'var(--fs-text)',
                                                color: '#fff',
                                            }),
                                        }}
                                        placeholder={`${translate({
                                            id: 'page.mobile.wallets.tabs.withdraw.selectTitle',
                                        })}`}
                                        value={
                                            options.find(
                                                option => option.value === currentNetwork,
                                            ) || ''
                                        }
                                        onChange={handleSelect}
                                        tabSelectsValue={false}
                                        className={`react-dropdown ${
                                            currentNetwork !== DEFAULT_NETWORK
                                                ? 'react-dropdown--active'
                                                : ''
                                        }`}
                                    />
                                </div>
                            </div>
                            <div className='content'>
                                <div
                                    className='content__title'
                                    style={{ color: 'var(--system-text-white-color) ' }}
                                >
                                    {translate('page.body.wallet.withdraw.depositDetails')}
                                </div>
                                {currentWalletsOpinion ? (
                                    <div className='position-relative content__wrapper'>
                                        {currentWalletsOpinion.wallet &&
                                        currentWalletsOpinion.withdrawal_enabled ? (
                                            renderWithdrawContent(currentWalletsOpinion.wallet)
                                        ) : (
                                            <div className='blur-disabled h-100'>
                                                <LockIcon className='pg-blur__content__icon' />
                                                {translate({
                                                    id: 'page.withdrawAdress.withdraw.disabled',
                                                })}
                                            </div>
                                        )}
                                    </div>
                                ) : null}
                                <div
                                    hidden={!(isFetchChildCurrenciesLoading || loading)}
                                    className='react-tabs__loading'
                                >
                                    <LoadingGif
                                        style={{ backgroundColor: 'var(--body-background-color)' }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <SelectModal
                    isOpen={showSelectModal}
                    onToggle={toggleSelectModal}
                    options={options}
                    onChooseOption={handleSelect}
                    title={translate({ id: 'page.body.wallets.tabs.withdraw.netWork' })}
                />
            </div>
        );
    };

    return (
        <div id='withdraw-address'>
            <div className='container d-flex flex-column justify-content-between'>
                {renderContent()}
            </div>

            <ModalWithdrawSubmit
                show={withdrawState.withdrawSubmitModal}
                currency={currency_id}
                onSubmit={toggleSubmitModal}
                isMobileDevice={true}
            />
            <ModalWithdrawConfirmation
                show={withdrawState.withdrawConfirmModal}
                amount={withdrawState.total}
                currency={currentNetwork}
                rid={confirmationAddress}
                onSubmit={handleWithdraw}
                onDismiss={toggleConfirmModal}
                selectedWalletFee={selectedWalletFee}
                ethFee={ethFee}
                ethBallance={ethBallance}
            />
        </div>
    );
};
