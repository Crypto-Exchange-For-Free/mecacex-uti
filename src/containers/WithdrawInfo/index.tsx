import { CurrencyIcon } from 'components/CurrencyIcon';
import * as React from 'react';
// import { Button } from 'react-bootstrap';
import { LightBulbTip } from 'assets/icons';
import { Decimal, WalletSelectCurrencyInfo } from 'components';
import SelectStyles from 'configs/walletSelectStyle';
import { formatNumber } from 'helpers';
import appMemo from 'helpers/appMemo';
import { useTranslate } from 'hooks/useTranslate';
import { isEqual } from 'lodash';
import _toString from 'lodash/toString';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import Select from 'react-select';
import { CurrencyInfo } from '../../components/CurrencyInfo';
import { TradeList } from '../../components/TradeList';
import {
    selectAllChildCurrencies,
    selectChildCurrencies,
    selectCurrencies,
    selectWithdrawLimitRemains,
    Wallet,
} from '../../modules';

interface WithdrawInfoProps {
    currency_id: string;
    wallets: Wallet[];
    currentNetwork: string;
}

const WithdrawInfoComponent: React.FC<WithdrawInfoProps> = (props: WithdrawInfoProps) => {
    const intl = useIntl();
    const translate = useTranslate();

    const { currency_id, wallets, currentNetwork } = props;
    // history
    const history = useHistory();

    // selector
    const currencies = useSelector(selectCurrencies, isEqual);
    const wallet = wallets.find(
        wallet => wallet.currency.toLowerCase() === currency_id.toLowerCase(),
    ) || {
        currency: '',
        name: '',
        type: 'fiat',
        fee: 0,
        fixed: 0,
    };
    const childCurrencies = useSelector(selectChildCurrencies, isEqual);
    const allChildCurrencies = useSelector(selectAllChildCurrencies);
    const allChildCurrencyIds = allChildCurrencies.map(currency => currency.id);
    const currentCurrency = currencies.find(currency => currency.id === currency_id.toLowerCase());
    const networkCurrency = childCurrencies.find(
        currency => currency.id === currentNetwork.toLowerCase(),
    );
    const minWithdrawAmount =
        networkCurrency && networkCurrency.min_withdraw_amount
            ? parseFloat(networkCurrency.min_withdraw_amount)
            : '-';
    // method

    const { payload } = useSelector(selectWithdrawLimitRemains);
    const { remains, limit } = payload;

    const options = currencies
        .filter(option => !allChildCurrencyIds.includes(option.id) && option.type === 'coin')
        .map(currency => {
            const newCurrency = {
                value: currency.id,
                label: (
                    <span>
                        <CurrencyIcon
                            style={{ width: '2rem', borderRadius: '50%' }}
                            currency_id={currency.id}
                            alt={currency.id}
                        />{' '}
                        {currency.id.toUpperCase()} | {currency.name.toUpperCase()}
                    </span>
                ),
            };

            return newCurrency;
        });

    const handleChange = (selectedOption: any) => {
        const currency_id = String(selectedOption.value);
        if (currency_id) {
            const location = {
                pathname: `/wallets/withdraw/coin/${currency_id.toUpperCase()}`,
            };
            history.push(location);
        }
    };

    // const [isOpen, setIsOpen] = React.useState(false);

    return (
        <div id='withdraw-info'>
            <div className='container withdraw-info__container'>
                {/* <div className="row withdraw-info__container__header">
					<div className="col-6 d-flex flex-wrap flex-row">
						<button
							className="withdraw-info__container__header__mode"
							onClick={() => history.push({ pathname: `/wallets/deposit/coin/${currency_id.toUpperCase()}` })}
						>
							{intl.formatMessage({ id: 'page.body.wallet.deposit' })}
						</button>
						<button className="withdraw-info__container__header__mode withdraw-info__container__header__mode--active">
							{intl.formatMessage({ id: 'page.body.wallet.withdraw' })}
						</button>
					</div>
					// selection
				</div> */}

                <div className='withdraw-info__container__selection'>
                    <div className='withdraw-info__container__selection__title'>
                        {translate('page.body.wallet.withdraw.selectCoin')}
                    </div>
                    <Select
                        autoFocus
                        backspaceRemovesValue={false}
                        controlShouldRenderValue={false}
                        hideSelectedOptions={false}
                        isClearable={false}
                        onChange={handleChange}
                        options={options}
                        placeholder={
                            currentCurrency
                                ? WalletSelectCurrencyInfo(currentCurrency)
                                : 'Search Coin/Token Name'
                        }
                        styles={SelectStyles}
                        tabSelectsValue={false}
                        value={options.filter(
                            option => option.value.toLowerCase() === currency_id.toLowerCase(),
                        )}
                    />
                </div>
                <div className='withdraw-info__container__stats'>
                    <div style={{ margin: '50px 0 0 0' }}>
                        <div style={{ padding: '0 4%' }}>
                            <CurrencyInfo currency_id={currency_id} />
                        </div>
                    </div>
                    <div className='withdraw-info__container__stats__table'>
                        <div className='withdraw-info__container__stats__table__row'>
                            <div className='withdraw-info__container__stats__table__row__label'>
                                {translate('page.body.wallet.withdraw.stats.minAmount')}
                            </div>
                            <div className='withdraw-info__container__stats__table__row__value'>
                                {minWithdrawAmount +
                                    ' ' +
                                    (networkCurrency
                                        ? networkCurrency?.id.toUpperCase()
                                        : currentCurrency?.id.toUpperCase())}
                            </div>
                        </div>
                        <div className='withdraw-info__container__stats__table__row'>
                            <div className='withdraw-info__container__stats__table__row__label'>
                                {translate('page.body.wallet.withdraw.stats.remains')}
                            </div>
                            <div className='withdraw-info__container__stats__table__row__value'>
                                {`${formatNumber(
                                    Decimal.formatRemoveZero(_toString(remains), 6),
                                )} / `}
                                <span
                                    style={{
                                        color: 'var(--primary)',
                                    }}
                                >
                                    {formatNumber(_toString(limit)) + ` USDT`}
                                </span>
                            </div>
                        </div>
                    </div>
                    <div className='row mt-5 withdraw-info-tip'>
                        <div className='col-12'>
                            <div className='d-flex align-items-center'>
                                <LightBulbTip className='withdraw-info-tip__icon' />
                                <span className='ml-2 withdraw-info-tip__title'>
                                    {intl.formatMessage({
                                        id: 'page.body.plugins.wallet.withdraw.info.tips',
                                    })}
                                    :{' '}
                                </span>
                            </div>
                            <div className='ml-2 mt-2 withdraw-info-tip__list'>
                                <p>
                                    {intl.formatMessage({
                                        id: 'page.body.plugins.wallet.withdraw.info.tip1',
                                    })}
                                </p>
                                <p>
                                    {intl.formatMessage({
                                        id: 'page.body.plugins.wallet.withdraw.info.tip2',
                                    })}
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className='d-flex flex-wrap' style={{ padding: '5px 24px' }}>
                        <div className='col-12'>
                            <h5>{intl.formatMessage({ id: 'page.body.wallet.goToTrade' })}:</h5>
                        </div>
                        <div className='col-12 d-flex flex-wrap'>
                            <TradeList currency_id={currency_id} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const WithdrawInfo = appMemo(WithdrawInfoComponent);

export { WithdrawInfo };
