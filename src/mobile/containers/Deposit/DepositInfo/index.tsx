import { CurrencyInfo, TradeList, WalletSelectCurrencyInfo } from 'components';
import { CurrencyIcon } from 'components/CurrencyIcon';
import SelectStyles from 'configs/walletSelectStyle';
import { getDepositInfo } from 'helpers/getDepositInfo';
import { useTranslate } from 'hooks/useTranslate';
import { SelectModalCrypto } from 'mobile/components';
import { Currency, selectAllChildCurrencies, selectCurrencies } from 'modules';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router';
import Select from 'react-select';
import tipIcon from './assets/bulb.svg';

interface DepositInfoProps {
	currentNetwork?: string;
}

export const DepositInfo: React.FC<DepositInfoProps> = (props: DepositInfoProps) => {
	const { currentNetwork } = props;
	const { currency_id } = useParams<{ currency_id: string }>();
	const translate = useTranslate();
	const history = useHistory();

	const [showModal, setShowModal] = React.useState<boolean>(false);
	function toggleModal() { setShowModal(!showModal); }

	// selectors
	const currencies = useSelector(selectCurrencies);
	const currentCurrency = currencies.find(currency => currency.id === currency_id.toLowerCase());

	// tslint:disable-next-line:variable-name
	const allChildCurrencies = useSelector(selectAllChildCurrencies);
	const allChildCurrencyIds = allChildCurrencies.map(cur => cur.id);
	// tslint:disable-next-line:no-shadowed-variable

	const currency = currencies.find((currency: Currency) => String(currency.id).toLowerCase() === currentNetwork?.toLowerCase());

	const textConfirmation = translate('page.body.wallets.tabs.deposit.ccy.message.confirmation', {
		confirmations: currency?.min_confirmations ?? '-',
	});
	const textInfo = getDepositInfo(Number(currency?.min_deposit_amount), Number(currency?.deposit_fee), currency_id);

	const textMinDeposit = translate('page.body.wallets.tabs.deposit.ccy.message.mindeposit', textInfo);

	const textDepositFee = translate('page.body.wallets.tabs.deposit.ccy.message.depositfee', textInfo);

	// method

	// tslint:disable-next-line:no-shadowed-variable
	const filteredCurrencies = currencies
		.filter(option => !allChildCurrencyIds.includes(option.id) && option.type === 'coin')
		.sort((a, b) => a.position - b.position);
	const options = filteredCurrencies.map(currency => {
		const newCurrency = {
			value: currency.id,
			label: (
				<span className="select-item">
					<CurrencyIcon style={{ width: '2rem', borderRadius: '50%' }} currency_id={currency.id} />{' '}
					<span className='label-primary'>{currency.id.toUpperCase()}</span>
					<span className='label-secondary'>{currency.name.toUpperCase()}</span>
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
	];

	const handleChange = (selectedOption: any) => {
		const selectedCurrency = String(selectedOption.value);
		const location = {
			pathname: `/wallets/${selectedCurrency.toLowerCase()}/deposit`,
		};
		history.push(location);
	};

	return (
		<div id="mobile-deposit-info">
			<div className="container deposit-info__container">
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
				<div className="deposit-info__search-coin">
					<div className="deposit-step-title" style={{ marginTop: 29 }}>
						{translate('page.body.wallet.deposit.selectCoin')}
					</div>
					<div onClick={toggleModal} style={{ position: "relative" }}>
						<div style={{ position: 'absolute', width: "100%", height: '100%', zIndex: 1000, cursor: "pointer" }}></div>
						<Select
							backspaceRemovesValue={false}
							controlShouldRenderValue={false}
							// hideSelectedOptions={false}
							menuPortalTarget={document.body}
							isClearable={false}
							onChange={handleChange}
							options={options}
							placeholder={
								currentCurrency
									? WalletSelectCurrencyInfo(currentCurrency)
									: translate('page.body.wallet.searchBoxPlaceholder')
							}
							styles={SelectStyles}
							tabSelectsValue={false}
							value={options.filter(option => option.value.toLowerCase() === currency_id.toLowerCase())}
						/>
					</div>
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
				<div className="deposit-info__wrapper">
					<div className="row" style={{ marginTop: '50px' }}>
						<div className="col-12">
							<CurrencyInfo currency_id={currency_id} />
						</div>
					</div>
					<div className="deposit-info__amount">
						{amountItems.map(item => (
							<div className="deposit-info__amount__item" key={item.label}>
								<div className="deposit-info__amount__item__label">{item.label}</div>
								<div className="deposit-info__amount__item__content">{item.content}</div>
							</div>
						))}
					</div>
					<div className="row mt-5 deposit-info-tip">
						<div className="col-12">
							<div className="d-flex align-items-center">
								<img src={tipIcon} alt="image" className="deposit-info-tip__icon" />
								<span className="ml-2">{translate('page.body.wallet.tips')}: </span>
							</div>
							<div className="ml-2 mt-2 deposit-info-tip__list">
								<p>{textConfirmation}</p>
								<p>{textMinDeposit}</p>
								<p>{textDepositFee}</p>
							</div>
						</div>
					</div>
					<div className="d-flex flex-wrap" style={{ padding: '5px 24px' }}>
						<div className="col-12">
							<h5>{translate('page.body.wallet.goToTrade')}:</h5>
						</div>
						<div className="col-12 d-flex flex-wrap">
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
			<SelectModalCrypto
				isOpen={showModal}
				onToggle={toggleModal}
				options={options}
				title={translate('page.body.wallet.deposit.selectCoin')}
				onChooseOption={handleChange}
			/>
		</div>
	);
};
