import { CurrencyInfo, TradeList, WalletSelectCurrencyInfo } from 'components';
import { CurrencyIcon } from 'components/CurrencyIcon';
import SelectStyles from 'configs/walletSelectStyle';
import { getDepositInfo } from 'helpers/getDepositInfo';
import { useTranslate } from 'hooks/useTranslate';
import { isEqual } from 'lodash';
import {
    Currency,
    selectAllChildCurrencies,
    selectChildCurrencies,
    selectCurrencies,
} from 'modules';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router';
import Select from 'react-select';

interface DepositInfoProps {
    currentNetwork?: string;
}

const DepositInfoComponent: React.FC<DepositInfoProps> = (props: DepositInfoProps) => {
    const { currentNetwork } = props;
    const { currency_id } = useParams<{ currency_id: string }>();
    const translate = useTranslate();
    const history = useHistory();

    // selectors
    const currencies = useSelector(selectCurrencies, isEqual);
    // tslint:disable-next-line:variable-name
    const childCurrencies = useSelector(selectChildCurrencies, isEqual);
    const allChildCurrencies = useSelector(selectAllChildCurrencies, isEqual);
    const allChildCurrencyIds = allChildCurrencies.map(cur => cur.id);
    // tslint:disable-next-line:no-shadowed-variable

    const currency = currencies.find(
        (currency: Currency) => String(currency.id).toLowerCase() === currency_id?.toLowerCase(),
    );
    const currencyNetwork = childCurrencies.find(
        currency => String(currency.id).toLowerCase() === currentNetwork?.toLowerCase(),
    );

    const textInfo = getDepositInfo(
        Number(currencyNetwork?.min_deposit_amount),
        Number(currencyNetwork?.deposit_fee),
        currency_id,
    );

    // method

    // tslint:disable-next-line:no-shadowed-variable
    const options = currencies
        .filter(option => !allChildCurrencyIds.includes(option.id) && option.type === 'coin')
        .map(currency => {
            const newCurrency = {
                value: currency.id,
                label: (
                    <span className='select-item'>
                        <CurrencyIcon
                            style={{ width: '2rem', borderRadius: '50%' }}
                            currency_id={currency.id}
                        />{' '}
                        {currency.id.toUpperCase()} | {currency.name.toUpperCase()}
                    </span>
                ),
            };

            return newCurrency;
        });

    const recommendCurrencies = currencies.filter(item => item.type === 'coin').slice(0, 4);

    const amountItems = [
        {
            label: translate('page.body.wallet.deposit.stats.minAmount'),
            content: textInfo.min_deposit_amount + ' ' + textInfo.currency,
        },
        {
            label: translate('page.body.wallet.deposit.stats.fee'),
            content: textInfo.deposit_fee + ' ' + textInfo.unit,
        },

        {
            label: translate('page.body.wallets.tabs.deposit.ccy.message.confirmation.noArgs'),
            content: (currencyNetwork?.min_confirmations ?? '-') + ' ' + 'Block Network',
        },
    ];

    const handleChange = (selectedOption: any) => {
        const selectedCurrency = String(selectedOption.value);
        const location = {
            pathname: `/wallets/deposit/coin/${selectedCurrency.toUpperCase()}`,
        };
        history.push(location);
    };

    return (
        <div id='deposit-info'>
            <div className='container deposit-info__container'>
                {/* <div className="row deposit-info__container__header">
					<div className="col-6 d-flex flex-wrap ">
						<button className="deposit-info__container__header__mode deposit-info__container__header__mode--active">
							{translate('page.body.wallet.deposit')}
						</button>
						<button
							className="deposit-info__container__header__mode"
							onClick={() => history.push({ pathname: `/wallets/withdraw/coin/${currency_id.toUpperCase()}` })}
						>
							{translate('page.body.wallet.withdraw')}
						</button>
					</div>
					<div className="col-6 deposit-info__container__header__selection">
						<Select
							autoFocus
							backspaceRemovesValue={false}
							controlShouldRenderValue={false}
							hideSelectedOptions={false}
							isClearable={false}
							onChange={handleChange}
							options={options}
							placeholder={translate('page.body.wallet.searchBoxPlaceholder')}
							styles={SelectStyles}
							tabSelectsValue={false}
							value={options.filter(option => option.value.toLowerCase() === currency_id.toLowerCase())}
						/>
					</div>
				</div> */}
                <div className='deposit-info__search-coin'>
                    <div className='deposit-step-title' style={{ marginTop: 24 }}>
                        {translate('page.body.wallet.deposit.selectCoin')}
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
                            currency ? WalletSelectCurrencyInfo(currency) : 'Search Coin/Token Name'
                        }
                        styles={SelectStyles}
                        tabSelectsValue={false}
                        value={options.filter(
                            option => option.value.toLowerCase() === currency_id.toLowerCase(),
                        )}
                    />
                    {/* <div className="deposit-info__recommend-list">
						{recommendCurrencies.map((item) => (
							<Link to={"/wallets/deposit/coin/" + item.id.toUpperCase()}>
								<div className="deposit-info__recommend-list__item">
									<img src={item.icon_url} alt="" className="deposit-info__recommend-list__item__icon" />
									<div className="deposit-info__recommend-list__item__label">{item.id.toUpperCase()}</div>
								</div>
							</Link>
						))}
					</div> */}
                </div>
                <div className='deposit-info__wrapper'>
                    <div style={{ padding: '0 4%' }}>
                        <div>
                            <CurrencyInfo currency_id={currency_id} />
                        </div>
                    </div>
                    <div className='deposit-info__amount'>
                        <div className='deposit-info__amount__title'>
                            {/* attention */}
                            {translate('page.body.wallet.tips')}
                        </div>
                        {amountItems.map(item => (
                            <div className='deposit-info__amount__item' key={item.label}>
                                <div className='deposit-info__amount__item__label'>
                                    {item.label}
                                </div>
                                <div className='deposit-info__amount__item__content'>
                                    {item.content}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className='d-flex flex-wrap mt-5' style={{ padding: '5px 24px' }}>
                        <div className='col-12'>
                            <h5>{translate('page.body.wallet.goToTrade')}:</h5>
                        </div>
                        <div className='col-12 d-flex flex-wrap'>
                            <TradeList currency_id={currency_id} />
                        </div>
                    </div>

                    {/* <div className="d-flex flex-wrap" style={{ padding: '25px 0px' }}>
						<div className="col-12">
							<h5>{translate('page.body.wallet.goToTrade')}:</h5>
						</div>
						<div className="col-12 d-flex flex-wrap">
							<TradeList currency_id={currency_id} />
						</div>
					</div> */}
                </div>
            </div>
        </div>
    );
};

export const DepositInfo = React.memo(DepositInfoComponent);
