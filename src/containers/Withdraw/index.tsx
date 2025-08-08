import { FrownOutlined } from '@ant-design/icons';
import { Modal } from 'antd';
import classnames from 'classnames';
import _toNumber from 'lodash/toNumber';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { Beneficiaries, CustomInput, SummaryField } from '../../components';
import DecimalLib from 'decimal.js';
import { Decimal } from '../../components/Decimal';
import { DEFAULT_CURRENCY_PRECISION } from '../../constants';
import { cleanPositiveFloatInput, precisionRegExp } from '../../helpers';
import { Beneficiary } from '../../modules';
import { useTranslate } from 'hooks/useTranslate';

export interface WithdrawProps {
    currency: string;
    fee: number;
    onClick: (amount: string, total: string, beneficiary: Beneficiary, otpCode: string) => void;
    fixed: number;
    className?: string;
    type: 'fiat' | 'coin';
    twoFactorAuthRequired?: boolean;
    withdrawAmountLabel?: string;
    withdraw2faLabel?: string;
    withdrawFeeLabel?: string;
    withdrawTotalLabel?: string;
    withdrawButtonLabel?: string;
    withdrawDone: boolean;
    isMobileDevice?: boolean;
    ethFee: number | undefined;
    ethBallance?: string;
    minWithdrawAmount?: string;
    limitWitdraw24h?: string;
    limitWitdraw24hLabel?: string;
    remains: number;
    limit: number;
    price?: number;
    translate: (params: Parameters<ReturnType<typeof useTranslate>>[0]) => string;
    total_balance: number;
    parent_balance: DecimalLib;
    parent_currency_unit: string;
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

interface WithdrawState {
    amount: string;
    beneficiary: Beneficiary;
    otpCode: string;
    withdrawAmountFocused: boolean;
    withdrawCodeFocused: boolean;
    total: string;
    inputWarningBorder: boolean;
    beneficiaryWarning: boolean;
}

const initialState: WithdrawState = {
    amount: '',
    beneficiary: defaultBeneficiary,
    otpCode: '',
    withdrawAmountFocused: false,
    withdrawCodeFocused: false,
    total: '',
    inputWarningBorder: false,
    beneficiaryWarning: false,
};
export class Withdraw extends React.Component<WithdrawProps, WithdrawState> {
    public state = {
        ...initialState,
    };

    public componentWillReceiveProps(nextProps) {
        const { currency, withdrawDone } = this.props;
        if (
            (nextProps && JSON.stringify(nextProps.currency) !== JSON.stringify(currency)) ||
            (nextProps.withdrawDone && !withdrawDone)
        ) {
            this.setState({
                ...initialState,
            });
        }
    }

    private handleCheckButtonDisabled = (
        total: string,
        beneficiary: Beneficiary,
        otpCode: string,
    ) => {
        const { amount } = this.state;
        const { minWithdrawAmount, remains } = this.props;
        const isPending = beneficiary.state && beneficiary.state.toLowerCase() === 'pending';
        const isLimitWithdraw24h = Number(remains) === 0;
        const { parent_balance } = this.props;
        return (
            Number(total) <= 0 ||
            !Boolean(beneficiary.id) ||
            isPending ||
            !Boolean(otpCode) ||
            Number(amount) < Number(minWithdrawAmount) ||
            isLimitWithdraw24h ||
            !this.isSafeWithdraw() ||
            parent_balance.toNumber() < Number(amount)
        );
    };

    private renderWarning() {
        if (!this.isSafeWithdraw())
            return (
                <span style={{ color: 'var(--system-red)', fontSize: '1rem', margin: '0 0.5rem' }}>
                    {this.props.translate('page.body.wallets.tabs.withdraw.warning.remains')}
                    <a
                        href='/profile/kyc'
                        style={{ color: 'var(--primary)', fontSize: '1rem', marginLeft: '0.5rem' }}
                    >
                        {this.props.translate('page.body.wallets.tabs.withdraw.forward.kyc')}
                    </a>
                </span>
            );
        const { parent_balance, minWithdrawAmount } = this.props;
        const { amount } = this.state;
        if (Number(minWithdrawAmount) > Number(amount) && amount.length) {
            return (
                <span style={{ color: 'var(--system-red)', fontSize: '1rem', margin: '0 0.5rem' }}>
                    {this.props.translate('page.body.wallets.withdraw.minAmount') +
                        ': ' +
                        this.props.minWithdrawAmount +
                        ' ' +
                        this.props.currency.toUpperCase()}
                </span>
            );
        }
        if (parent_balance.toNumber() < Number(amount)) {
            return (
                <span style={{ color: 'var(--system-red)', fontSize: '1rem', margin: '0 0.5rem' }}>
                    {this.props.translate('page.body.wallets.tabs.withdraw.warning.balance')}
                </span>
            );
        }
        return null;
    }

    private renderBeneficiaryWarning() {
        if (this.state.amount.length) {
            if (this.state.beneficiary.id === 0) {
                return (
                    <span
                        style={{
                            color: 'var(--system-red)',
                            fontSize: 'var(--fs-caption)',
                            margin: '0 0.5rem',
                        }}
                    >
                        {this.props.translate(
                            'page.body.wallets.tabs.withdraw.warning.beneficiary',
                        )}
                    </span>
                );
            }

            if (this.state.beneficiary.state === 'pending') {
                return (
                    <span
                        style={{
                            color: 'var(--system-red)',
                            fontSize: 'var(--fs-caption)',
                            margin: '0 0.5rem',
                        }}
                    >
                        {this.props.translate(
                            'page.body.wallets.tabs.withdraw.warning.beneficiary.pending',
                        )}
                    </span>
                );
            }
        }

        return null;
    }

    private renderFee = () => {
        const { fee, currency, ethFee } = this.props;

        return (
            <React.Fragment>
                <span hidden={Number(fee) === 0}>
                    <span style={{ color: 'var(--system-text-white-color)' }}>
                        <Decimal fixed={DEFAULT_CURRENCY_PRECISION}>{fee}</Decimal>
                    </span>
                    {' ' + currency.toUpperCase()}
                </span>
                <span hidden={Number(fee) !== 0}>
                    <span style={{ color: 'var(--system-text-white-color)' }}>
                        <Decimal fixed={DEFAULT_CURRENCY_PRECISION}>{ethFee}</Decimal>
                    </span>
                    {' ETH'}
                </span>
            </React.Fragment>
        );
    };
    private renderPriceCurrencyByUSD = () => {
        const price = _toNumber(this.props.price) * _toNumber(this.state.amount);
        return price ? (
            <span>
                <span style={{ color: 'var(--system-text-white-color)' }}>
                    <Decimal fixed={DEFAULT_CURRENCY_PRECISION}>{price.toString()}</Decimal>
                </span>
                {' USDT'}
            </span>
        ) : (
            <span>
                <span style={{ color: 'var(--system-text-white-color)' }}>0</span> {' USDT'}
            </span>
        );
    };
    private renderTotal = () => {
        const total = this.state.total;
        const { currency } = this.props;

        return total ? (
            <span>
                <Decimal fixed={DEFAULT_CURRENCY_PRECISION}>{total.toString()}</Decimal>
                {' ' + currency.toUpperCase()}
            </span>
        ) : (
            <span>0 {currency.toUpperCase()}</span>
        );
    };

    private renderOtpCodeInput = () => {
        const { otpCode, withdrawCodeFocused } = this.state;
        const { withdraw2faLabel } = this.props;
        const withdrawCodeClass = classnames('cr-withdraw__group__code', {
            'cr-withdraw__group__code--focused': withdrawCodeFocused,
        });

        return (
            <React.Fragment>
                <div className={withdrawCodeClass}>
                    <div className='cr-withdraw__group__code__label'>2FA Code</div>
                    <CustomInput
                        type='number'
                        label={withdraw2faLabel || '2FA code'}
                        placeholder={withdraw2faLabel || '2FA code'}
                        defaultLabel='2FA code'
                        handleChangeInput={this.handleChangeInputOtpCode}
                        inputValue={otpCode}
                        handleFocusInput={() => this.handleFieldFocus('code')}
                        classNameLabel='cr-withdraw__label'
                        classNameInput='cr-withdraw__input cr-withdraw__input--2fa'
                        autoFocus={false}
                    />
                </div>
                <div className='cr-withdraw__divider cr-withdraw__divider-two' />
            </React.Fragment>
        );
    };

    private handleClick = () => {
        const { ethBallance, ethFee, fee } = this.props;
        if (fee === 0) {
            // fee is zero, let use eth fee
            if (!ethBallance) {
                Modal.error({
                    centered: true,
                    icon: <FrownOutlined />,
                    title: "Can't withdraw",
                    content: `You need to generate ETH Wallets Address before withdraw!`,
                });

                return;
            }
            if (!ethFee || ethFee <= 0) {
                Modal.warning({
                    centered: true,
                    icon: <FrownOutlined />,
                    title: "Can't withdraw",
                    content: `ETH Fee is unavailable now!`,
                });

                return;
            }
            if (Number(ethBallance) < Number(ethFee)) {
                Modal.warning({
                    centered: true,
                    icon: <FrownOutlined />,
                    title: "Can't withdraw",
                    content: `You don't have enough ETH tokens to pay fee. Need more ${(
                        Number(ethFee) - Number(ethBallance)
                    ).toFixed(5)} ETH Tokens`,
                });

                return;
            }
        }
        this.setState({
            ...this.state,
            amount: '',
            otpCode: '',
        });
        this.props.onClick(
            this.state.amount,
            this.state.total,
            this.state.beneficiary,
            this.state.otpCode,
        );
    };

    private handleFieldFocus = (field: string) => {
        switch (field) {
            case 'amount':
                this.setState(prev => ({
                    withdrawAmountFocused: !prev.withdrawAmountFocused,
                }));
                break;
            case 'code':
                this.setState(prev => ({
                    withdrawCodeFocused: !prev.withdrawCodeFocused,
                }));
                break;
            default:
                break;
        }
    };

    private handleChangeInputAmount = (value: string) => {
        const { fixed } = this.props;
        const convertedValue = cleanPositiveFloatInput(value);
        if (convertedValue.match(precisionRegExp(fixed))) {
            const amount =
                convertedValue !== ''
                    ? new DecimalLib(convertedValue).toFixed(fixed, DecimalLib.ROUND_DOWN)
                    : '';
            const total =
                amount !== '' ? new DecimalLib(amount).minus(this.props.fee).toFixed(fixed) : '';

            if (Number(total) <= 0) {
                this.setTotal((0).toFixed(fixed));
            } else {
                this.setTotal(total);
            }

            this.setState({
                amount: convertedValue,
            });

            const { beneficiary } = this.state;
            const { minWithdrawAmount, parent_balance } = this.props;

            const beneficiaryWarning =
                (!beneficiary.data.address || beneficiary.state === 'pending') &&
                convertedValue.length > 0;

            const inputWarningBorder =
                (Number(minWithdrawAmount) > Number(convertedValue) && convertedValue.length > 0) ||
                parent_balance.lessThan(convertedValue);
            this.setState({
                inputWarningBorder: inputWarningBorder,
                beneficiaryWarning: beneficiaryWarning,
            });
        }
    };

    private setTotal = (value: string) => {
        this.setState({ total: value });
    };

    private handleChangeBeneficiary = (value: Beneficiary) => {
        this.setState({
            beneficiary: value,
        });
    };

    private handleChangeInputOtpCode = (otpCode: string) => {
        this.setState({ otpCode });
    };

    private isSafeWithdraw = () => {
        return _toNumber(this.state.amount) * _toNumber(this.props.price) <= this.props.remains;
    };

    getParentBalanceFixed() {
        return this.props.parent_balance.toFixed(this.props.fixed, DecimalLib.ROUND_DOWN);
    }
    public render() {
        const { amount, beneficiary, total, withdrawAmountFocused, otpCode } = this.state;
        const {
            className,
            currency,
            type,
            twoFactorAuthRequired,
            withdrawAmountLabel,
            withdrawFeeLabel,
            withdrawTotalLabel,
            withdrawButtonLabel,
            isMobileDevice,
        } = this.props;

        const cx = classnames('cr-withdraw', className);
        const lastDividerClassName = classnames('cr-withdraw__divider', {
            'cr-withdraw__divider-one': twoFactorAuthRequired,
            'cr-withdraw__divider-two': !twoFactorAuthRequired,
        });

        const withdrawAmountClass = classnames('cr-withdraw__group__amount', {
            'cr-withdraw__group__amount--focused': withdrawAmountFocused,
        });

        return (
            <div className={cx}>
                <div className='cr-withdraw-column'>
                    <div className='cr-withdraw__group__address'>
                        <div
                            className={`${
                                this.state.beneficiaryWarning &&
                                'cr-withdraw__group__address--warning'
                            }`}
                        >
                            <Beneficiaries
                                currency={currency}
                                type={type}
                                onChangeValue={this.handleChangeBeneficiary}
                            />
                        </div>
                        {this.renderBeneficiaryWarning()}
                    </div>
                    <div className='cr-withdraw__divider cr-withdraw__divider-one' />
                    <div
                        className={withdrawAmountClass}
                        style={{ position: 'relative', marginTop: '1rem' }}
                    >
                        <div className='cr-withdraw__group__amount__label'>
                            {/* <div className="cr-withdraw__group__amount__label__left">Amount</div> */}
                            {/* <div className="cr-withdraw__group__amount__label__left">Min Amount: {this.props.minWithdrawAmount ?? 0.0}</div> */}
                            {this.props.translate('page.body.wallet.withdraw.stats.balance')}:{' '}
                            {this.getParentBalanceFixed()}{' '}
                            {this.props.parent_currency_unit.toUpperCase()}
                        </div>
                        <div style={{ position: 'relative' }}>
                            <CustomInput
                                type='number'
                                label={withdrawAmountLabel || 'Withdrawal Amount'}
                                defaultLabel='Withdrawal Amount'
                                inputValue={amount}
                                placeholder={
                                    this.props.minWithdrawAmount === undefined
                                        ? withdrawAmountLabel || 'Amount'
                                        : this.props.translate(
                                              'page.body.wallets.withdraw.minAmount',
                                          ) +
                                          ': ' +
                                          parseFloat(this.props.minWithdrawAmount) +
                                          ' ' +
                                          currency.toUpperCase()
                                }
                                classNameInput={`cr-withdraw__input ${
                                    this.state.inputWarningBorder && 'cr-withdraw__input--warning'
                                }`}
                                handleChangeInput={this.handleChangeInputAmount}
                            />
                            <div
                                className='cr-withdraw__all-button'
                                onClick={() =>
                                    this.handleChangeInputAmount(this.getParentBalanceFixed())
                                }
                            >
                                {this.props.translate('page.stake.header.search.btn.all')}
                            </div>
                        </div>
                        <div
                            className={`cr-withdraw__group__amount__info ${
                                this.state.inputWarningBorder &&
                                'cr-withdraw__group__amount__info--warning'
                            }`}
                        >
                            <SummaryField
                                className='cr-withdraw__summary-field'
                                message={'Convert to USDT'}
                                content={this.renderPriceCurrencyByUSD()}
                            />
                            <SummaryField
                                className='cr-withdraw__summary-field'
                                message={withdrawFeeLabel ? withdrawFeeLabel : 'Fee'}
                                content={this.renderFee()}
                            />
                        </div>
                    </div>
                    {this.renderWarning()}
                    <div className={lastDividerClassName} />
                    {!isMobileDevice && twoFactorAuthRequired && this.renderOtpCodeInput()}
                </div>
                <div className='cr-withdraw-column' style={{ marginTop: 20 }}>
                    {isMobileDevice && twoFactorAuthRequired && this.renderOtpCodeInput()}
                    <div className='cr-withdraw__deep'>
                        <div className='cr-withdraw__deep__info'>
                            <div className='cr-withdraw__deep__info__message'>
                                {withdrawTotalLabel ? withdrawTotalLabel : 'Total Withdraw Amount'}
                            </div>
                            <div className='cr-withdraw__deep__info__content'>
                                {this.renderTotal()}
                            </div>
                        </div>
                        <Button
                            style={{ backgroundColor: 'var(--primary)' }}
                            variant='primary'
                            size='lg'
                            onClick={this.handleClick}
                            disabled={this.handleCheckButtonDisabled(total, beneficiary, otpCode)}
                            className='cr-withdraw__deep__button'
                        >
                            {withdrawButtonLabel ? withdrawButtonLabel : 'Withdraw'}
                        </Button>
                    </div>
                </div>
            </div>
        );
    }
}
