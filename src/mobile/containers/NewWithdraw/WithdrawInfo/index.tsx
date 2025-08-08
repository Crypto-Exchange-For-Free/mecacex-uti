import { CurrencyIcon } from 'components/CurrencyIcon';
import * as React from 'react';
// import { Button } from 'react-bootstrap';
import { WalletSelectCurrencyInfo } from 'components';
import SelectStyles from 'configs/walletSelectStyle';
import { useTranslate } from 'hooks/useTranslate';
import { SelectModal, SelectModalCrypto } from 'mobile/components';
import { selectAllChildCurrencies, selectCurrencies, selectWithdrawLimitRemains, Wallet } from 'modules';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import Select from 'react-select';

// const SelectStyles = {
// 	option: (provided, state) => ({
// 		...provided,
// 		backgroundColor: state.isFocused ? '#EFB91C' : 'var(--main-background-color)',
// 		color: state.isFocused ? '#000' : '#ffff',
// 		cursor: 'pointer',
// 	}),
// 	control: (provided, state) => ({
// 		...provided,
// 		border: '1px solid #4A505',
// 		color: '#000',
// 		backgroundColor: 'var(--body-background-color)',
// 	}),
// 	placeholder: (provided, state) => ({
// 		...provided,
// 		color: '#fff',
// 	}),
// 	singleValue: (provided, state) => ({
// 		...provided,
// 		border: '1px solid #4A505',
// 		color: '#fff',
// 		backgroundColor: '#000456',
// 	}),
// 	menu: (provided, state) => ({
// 		...provided,
// 		border: '1px solid #4A505',
// 		color: '#fff',
// 		backgroundColor: 'var(--main-background-color)',
// 		overflow: 'hidden',
// 		textOverflow: 'ellipsis',
// 		whiteSpace: 'nowrap',
// 	}),
// 	input: (provided, state) => ({
// 		...provided,
// 		color: '#fff',
// 	}),
// };
interface WithdrawInfoProps {
	currency_id: string;
	wallets: Wallet[];
}

export const WithdrawInfo: React.FC<WithdrawInfoProps> = (props: WithdrawInfoProps) => {
	const intl = useIntl();
	const translate = useTranslate();

	const { currency_id, wallets } = props;
	// history
	const history = useHistory();

	// selector
	const currencies = useSelector(selectCurrencies);
	const wallet = wallets.find(wallet => wallet.currency.toLowerCase() === currency_id.toLowerCase()) || {
		currency: '',
		name: '',
		type: 'fiat',
		fee: 0,
		fixed: 0,
	};
	const allChildCurrencies = useSelector(selectAllChildCurrencies);
	const allChildCurrencyIds = allChildCurrencies.map(currency => currency.id);
	const currentCurrency = currencies.find((currency) => currency.id === currency_id.toLowerCase());
	const minWithdrawAmount =
			currentCurrency && currentCurrency.min_withdraw_amount ? currentCurrency.min_withdraw_amount : undefined;
	// method

	const {payload} = useSelector(selectWithdrawLimitRemains);
	const {remains, limit} = payload;

	const options = currencies
		.filter(option => !allChildCurrencyIds.includes(option.id) && option.type === 'coin')
		.map(currency => {
			const newCurrency = {
				value: currency.id,
				label: (
					<span className="select-item">
						<CurrencyIcon style={{ width: '2rem', borderRadius: '50%' }} currency_id={currency.id} />{' '}
						<span className='label-primary'>{currency.id.toUpperCase()}</span>
						<span className='label-secondary'>{currency.name}</span>
					</span>
				),
			};

			return newCurrency;
		});

	const handleChange = (selectedOption: any) => {
		const currency_id = String(selectedOption.value);
		if (currency_id) {
			const location = {
				pathname: `/wallets/${currency_id.toLowerCase()}/withdraw`,
			};
			history.push(location);
		}
	};

	const [showSelectModal, setShowSelectModal] = React.useState<boolean>(false);
	function handleToggleSelectModal() { setShowSelectModal(!showSelectModal); }

	return (
		<div id="withdraw-info">
			<div className="container withdraw-info__container">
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

				<div className="withdraw-info__container__selection">
					<div className="withdraw-info__container__selection__title">
						{translate("page.body.wallet.withdraw.selectCoin")}
					</div>
					<div style={{ position: "relative" }}>
						<div
							className='mobile-select-modal-trigger'
							onClick={() => setShowSelectModal(true)}
						/>
						<Select
							backspaceRemovesValue={false}
							controlShouldRenderValue={false}
							hideSelectedOptions={false}
							isClearable={false}
							onChange={handleChange}
							options={options}
							placeholder={
								currentCurrency ?
								WalletSelectCurrencyInfo(currentCurrency)
								:"Search Coin/Token Name"
							}
							styles={SelectStyles}
							tabSelectsValue={false}
							value={options.filter(option => option.value.toLowerCase() === currency_id.toLowerCase())}
						/>
					</div>
				</div>
				{/* <div className="withdraw-info__container__stats">
					<div className="row" style={{ marginTop: '50px' }}>
						<div className="col-12">
							<CurrencyInfo currency_id={currency_id} />
						</div>
					</div>
					<div className="withdraw-info__container__stats__table">
						<div className="withdraw-info__container__stats__table__row">
							<div className="withdraw-info__container__stats__table__row__label">{translate("page.body.wallet.withdraw.stats.minAmount")}</div>
							<div className="withdraw-info__container__stats__table__row__value">{minWithdrawAmount + " " + currentCurrency?.id.toUpperCase()}</div>
						</div>
						<div className="withdraw-info__container__stats__table__row">
							<div className="withdraw-info__container__stats__table__row__label">{translate("page.body.wallet.withdraw.stats.remains")}</div>
							<div className="withdraw-info__container__stats__table__row__value">
								{`${formatNumber(Decimal.formatRemoveZero(_toString(remains), 6))} / `}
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
					<div className="row mt-5 withdraw-info-tip">
						<div className="col-12">
							<div className="d-flex align-items-center">
								<img src={lightBulbIcon} alt="image" className="withdraw-info-tip__icon" />
								<span className="ml-2">
									{intl.formatMessage({ id: 'page.body.plugins.wallet.withdraw.info.tips' })}:{' '}
								</span>
							</div>
							<div className="ml-2 mt-2 withdraw-info-tip__list">
								<p>{intl.formatMessage({ id: 'page.body.plugins.wallet.withdraw.info.tip1' })}</p>
								<p>{intl.formatMessage({ id: 'page.body.plugins.wallet.withdraw.info.tip2' })}</p>
							</div>
						</div>
					</div>
					<div className="d-flex flex-wrap" style={{ padding: '5px 24px' }}>
                        <div className="col-12">
                            <h5>{intl.formatMessage({ id: 'page.body.wallet.goToTrade' })}:</h5>
                        </div>
                        <div className="col-12 d-flex flex-wrap">
                            <TradeList currency_id={currency_id} />
                        </div>
                    </div>
				</div> */}
				<SelectModalCrypto
					isOpen={showSelectModal}
					onToggle={handleToggleSelectModal}
					options={options}
					title={translate("page.body.wallet.withdraw.selectCoin")}
					onChooseOption={handleChange}
				/>
			</div>
		</div>
	);
};
