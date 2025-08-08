import { Table } from 'antd';
import { CurrencyIcon } from 'components/CurrencyIcon';
import { useTranslate } from 'hooks/useTranslate';
import { Market, marketsFetch, selectMarkets, setCurrentMarket } from 'modules';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router';
interface Props {
	listData: any[];
	getPrecision: (currencyId: string) => (value: number) => string;
}
const CoinFilterTable = ({ listData, getPrecision }: Props) => {
	const dispatch = useDispatch();
	const history = useHistory();
	const markets = useSelector(selectMarkets);
	const translate = useTranslate();

	const dispatchFetchMarkets = React.useCallback(() => dispatch(marketsFetch()), [dispatch]);
	React.useEffect(() => {
		dispatchFetchMarkets();
	}, [dispatchFetchMarkets]);
	
	const handleClickCurrency = (market_id: string) => {
		const currentMarket: Market | undefined = markets.find(item => item.id === market_id.toLowerCase());

		if (currentMarket) {
			dispatch(setCurrentMarket(currentMarket));
			history.push(`/trading/${currentMarket.id}`);
		}
	};
	const columns = [
		{
			title: translate('page.homepage.table.head.coin'),
			dataIndex: 'coin',
			key: 'coin',
		},
		{
			title: `${translate('page.homepage.table.head.coin')} (USD) `,
			dataIndex: 'price',
			key: 'price',
		},
		{
			title: `24H ${translate('page.homepage.marketOverview.table.header.Change')} `,
			dataIndex: 'change',
			key: ' change',
		},
	];
	const getButtonClass = isDecreasing => {
		return !isDecreasing
			? 'td-mobile-cpn-market-list__body__markets__item__btn'
			: 'td-mobile-cpn-market-list__body__markets__item__btn--false';
	};
	const data = listData.map(coin => {
		return {
			key: coin.id,
			coin: (
				<div className="td-mobile-screen-home__market-main_table__coin">
					<CurrencyIcon width={25} currency_id={(coin.baseCurrency + '').toLowerCase()} isCircle={true} />
					<span>{coin.baseCurrency}</span>
				</div>
			),
			price: <span className="td-mobile-screen-home__market-main_table__price"> {getPrecision(coin.baseCurrency)(Number(coin.priceUSD))} </span>,
			change: (
				<div className={`d-flex justify-content-end ${getButtonClass(coin.isDecreasing)} mr-0`}>
					<button onClick={() => handleClickCurrency(coin.id)} className=" btn btn-primary ">
						{coin.price_change_percent}
					</button>
				</div>
			),
		};
	});
	return (
		<div>
			<Table columns={columns} dataSource={data} pagination={false} />
		</div>
	);
};
export default CoinFilterTable;
