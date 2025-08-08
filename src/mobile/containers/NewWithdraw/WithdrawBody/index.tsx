import { FrownOutlined } from '@ant-design/icons';
import { Modal } from 'antd';
import classnames from 'classnames';
import { Beneficiaries, CustomInput, Decimal, SummaryField } from 'components';
import { DEFAULT_CURRENCY_PRECISION } from '../../../../constants';
import { cleanPositiveFloatInput, formatNumber, precisionRegExp } from 'helpers';
import _toNumber from 'lodash/toNumber';
import _toString from 'lodash/toString';
import { Beneficiary } from 'modules';
import DecimalLib from 'decimal.js';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { WithdrawProps } from 'containers';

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

const initialState = {
    amount: '',
    beneficiary: defaultBeneficiary,
    otpCode: '',
    withdrawAmountFocused: false,
    withdrawCodeFocused: false,
    total: '',
    inputWarningBorder: false,
    beneficiaryWarning: false,
};
export class WithdrawBody extends React.Component<WithdrawProps, WithdrawState> {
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
    public componentDidMount() {
        // console.log('run function componentDidMount');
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
            parent_balance.lessThan(amount)
        );
    };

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

    private renderWarning() {
        if (!this.isSafeWithdraw()) {
            return (
                <span style={{ color: 'var(--system-red)', fontSize: 'var(--fs-caption)' }}>
                    {this.props.translate('page.body.wallets.tabs.withdraw.warning.remains')}
                    <a
                        href='/profile/kyc'
                        style={{
                            color: 'var(--primary)',
                            fontSize: 'var(--fs-caption)',
                            marginLeft: '0.5rem',
                        }}
                    >
                        {this.props.translate('page.body.wallets.tabs.withdraw.forward.kyc')}
                    </a>
                </span>
            );
        }
        const { parent_balance } = this.props;
        const { amount } = this.state;
        if (amount && parent_balance.lessThan(amount)) {
            return (
                <span
                    style={{
                        color: 'var(--system-red)',
                        fontSize: 'var(--fs-caption)',
                        margin: '0 0.5rem',
                    }}
                >
                    {this.props.translate('page.body.wallets.tabs.withdraw.warning.balance')}
                </span>
            );
        }
        if (amount.length && Number(this.props.minWithdrawAmount) > Number(amount)) {
            return (
                <span
                    style={{
                        color: 'var(--system-red)',
                        fontSize: 'var(--fs-caption)',
                        margin: '0 0.5rem',
                    }}
                >
                    {this.props.translate('page.body.wallet.withdraw.stats.minAmount') +
                        ': ' +
                        this.props.minWithdrawAmount +
                        ' ' +
                        this.props.currency.toUpperCase()}
                </span>
            );
        }
        return null;
    }

    private renderFee = () => {
        const { fee, currency, ethFee } = this.props;

        return (
            <React.Fragment>
                <span hidden={Number(fee) === 0}>
                    <span style={{ color: 'var(--system-text-white-color)', fontWeight: 500 }}>
                        <Decimal fixed={DEFAULT_CURRENCY_PRECISION}>{fee}</Decimal>
                    </span>
                    {' ' + currency.toUpperCase()}
                </span>
                <span hidden={Number(fee) !== 0}>
                    <span style={{ color: 'var(--system-text-white-color)', fontWeight: 500 }}>
                        <Decimal fixed={DEFAULT_CURRENCY_PRECISION}>{ethFee}</Decimal>
                    </span>
                    {' ETH'}
                </span>
            </React.Fragment>
        );
    };

    private renderRemains() {
        return (
            <>
                <span style={{ color: 'var(--system-text-white-color)' }}>
                    {`${formatNumber(Decimal.formatRemoveZero(_toString(this.props.remains), 6))}`}
                </span>
                {' / '}
                <span
                    style={{
                        color: 'var(--primary)',
                    }}
                >
                    {formatNumber(_toString(this.props.limit)) + ` USDT`}
                </span>
            </>
        );
    }

    private renderPriceCurrencyByUSD = () => {
        const price = _toNumber(this.props.price) * _toNumber(this.state.amount);
        return price ? (
            <span>
                <span style={{ color: 'var(--system-text-white-color)', fontWeight: 500 }}>
                    <Decimal fixed={DEFAULT_CURRENCY_PRECISION}>{price.toString()}</Decimal>
                </span>{' '}
                {' USDT'}
            </span>
        ) : (
            <span>
                <span style={{ color: 'var(--system-text-white-color)', fontWeight: 500 }}>0 </span>
                {' USDT'}
            </span>
        );
    };

    private renderMinAmount() {
        return (
            <span>
                <span style={{ color: 'var(--system-text-white-color)', fontWeight: 500 }}>
                    {this.props.minWithdrawAmount ?? 0}{' '}
                </span>
                {this.props.currency.toUpperCase()}
            </span>
        );
    }

    private renderTotal = () => {
        const total = this.state.total;
        const { currency } = this.props;

        return total ? (
            <span>
                {formatNumber(parseFloat(_toNumber(total).toFixed(DEFAULT_CURRENCY_PRECISION)))}{' '}
                {currency.toUpperCase()}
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
                    {/* <div className="cr-withdraw__group__code__label">2FA Code</div> */}
                    <CustomInput
                        type='number'
                        label={withdraw2faLabel || '2FA code'}
                        placeholder={withdraw2faLabel || '2FA code'}
                        defaultLabel='2FA code'
                        handleChangeInput={this.handleChangeInputOtpCode}
                        inputValue={otpCode}
                        handleFocusInput={() => this.handleFieldFocus('code')}
                        classNameLabel='cr-withdraw__label'
                        classNameInput='cr-withdraw__input'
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
                amount.trim() !== ''
                    ? new DecimalLib(amount).minus(this.props.fee).toFixed(fixed)
                    : '';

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
                    <div className={`cr-withdraw__group__address`}>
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
                    <div className={withdrawAmountClass} style={{ position: 'relative' }}>
                        <div className='cr-withdraw__group__amount__label'>
                            {/* {this.props.translate('page.body.wallets.withdraw.amount')} */}
                            {this.props.translate('page.body.wallet.withdraw.stats.balance')}:{' '}
                            {this.getParentBalanceFixed()}{' '}
                            {this.props.parent_currency_unit.toUpperCase()}
                        </div>
                        {/* <div className="cr-withdraw__group__amount__label-- cr-withdraw__group__amount__label--right">
							{this.props.translate('page.body.wallet.withdraw.stats.balance')}: {this.props.parent_balance ?? 0.0}
						</div> */}
                        <div style={{ position: 'relative' }}>
                            <CustomInput
                                type='number'
                                label={withdrawAmountLabel || 'Withdrawal Amount'}
                                defaultLabel='Withdrawal Amount'
                                inputValue={amount}
                                // placeholder={withdrawAmountLabel || 'Amount'}
                                placeholder={
                                    this.props.minWithdrawAmount === undefined
                                        ? withdrawAmountLabel || 'Amount'
                                        : this.props.translate(
                                              'page.body.wallet.withdraw.stats.minAmount',
                                          ) +
                                          ': ' +
                                          this.props.minWithdrawAmount +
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
                                message={this.props.translate(
                                    'page.body.wallet.withdraw.stats.minAmount',
                                )}
                                content={this.renderMinAmount()}
                            />
                            <SummaryField
                                className='cr-withdraw__summary-field'
                                message={withdrawFeeLabel ? withdrawFeeLabel : 'Fee'}
                                content={this.renderFee()}
                            />
                            <SummaryField
                                className='cr-withdraw__summary-field'
                                message={this.props.translate(
                                    'page.body.wallet.withdraw.stats.remains',
                                )}
                                content={this.renderRemains()}
                            />
                        </div>
                    </div>
                    {this.renderWarning()}
                    <div className={lastDividerClassName} />
                    {!isMobileDevice && twoFactorAuthRequired && this.renderOtpCodeInput()}
                </div>
                <div className='cr-withdraw-column' style={{ marginTop: 20 }}>
                    {/* <div>
						<SummaryField
							className="cr-withdraw__summary-field"
							message={'Convert to USDT'}
							content={this.renderPriceCurrencyByUSD()}
						/>
						<SummaryField
							className="cr-withdraw__summary-field"
							message={withdrawFeeLabel ? withdrawFeeLabel : 'Fee'}
							content={this.renderFee()}
						/>
						<SummaryField
							className="cr-withdraw__summary-field"
							message={withdrawTotalLabel ? withdrawTotalLabel : 'Total Withdraw Amount'}
							content={this.renderTotal()}
						/>
					</div> */}
                    {isMobileDevice && twoFactorAuthRequired && this.renderOtpCodeInput()}
                    <div className='cr-withdraw__deep'>
                        <div className='cr-withdraw__deep__content'>
                            <div className='cr-withdraw__deep__content__label'>
                                {withdrawTotalLabel ? withdrawTotalLabel : 'Total Withdraw Amount'}
                            </div>
                            <div className='cr-withdraw__deep__content__value'>
                                {this.renderTotal()}
                            </div>
                        </div>
                        <Button
                            style={{ backgroundColor: 'var(--primary)' }}
                            variant='primary'
                            size='lg'
                            onClick={this.handleClick}
                            disabled={this.handleCheckButtonDisabled(total, beneficiary, otpCode)}
                        >
                            {withdrawButtonLabel ? withdrawButtonLabel : 'Withdraw'}
                        </Button>
                    </div>
                </div>

                {/* <div className="withdrawNote">
					<div className="withdrawNote__right">
						<p>
							<span>{`1. ${this.props.translate('page.body.wallets.tabs.withdraw.note.minWithdraw')}: `}</span>
							<span>{this.props.minWithdrawAmount + ' ' + currency.toUpperCase()}</span>
						</p>
						<p>
							<span>{`2.${this.props.translate('page.body.wallets.tabs.withdraw.note.remains')}: `}</span>
							<span>
								{`${formatNumber(Decimal.formatRemoveZero(_toString(this.props.remains), this.props.fixed))} / `}
								<span
									style={{
										color: 'var(--primary)',
									}}
								>
									{formatNumber(_toString(this.props.limit)) + ` USDT`}
								</span>
							</span>
						</p>
						<p>
							<span>{`3. ${this.props.translate('page.body.wallets.tabs.withdraw.note.warning')}`}</span>
						</p>
					</div>
				</div> */}
            </div>
        );
    }
}
