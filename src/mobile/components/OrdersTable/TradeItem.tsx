import * as React from 'react';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import closeIcon from './assets/closeIcon.svg';
import { Decimal } from '../../../components';
import { localeDate, setTradeColor } from '../../../helpers';
import { selectMarkets } from '../../../modules';
import { Image } from 'antd';

const TradeItemComponent = props => {
	const { trade } = props;
	const intl = useIntl();
	const markets = useSelector(selectMarkets);

	const getOrderType = (side: string) => {
		if (!side) {
			return '';
		}

		return  <span style={{textTransform: "capitalize", fontSize:"12px", margin: 0}}>{side}</span>;
	};

	const currentMarket = (markets.length && markets.find(m => m.id === trade.market)) || {
		name: '',
		price_precision: 0,
		amount_precision: 0,
	};

	const marketName = currentMarket ? currentMarket.name : trade.market;
    const [amountUnit, priceUnit] = marketName.split("/");
	const orderType = getOrderType(trade.taker_type);
	const [orderDate, orderTime] = localeDate(trade.updated_at ? trade.updated_at : trade.created_at, 'fullDate').split(' ');
	const getTypeBackgroundColor = type => (type == 'buy' ? { backgroundColor: '#24B36E36' } : { backgroundColor: '#DF5F674D' });

	return (
		<div key={trade.id} className="pg-mobile-trade-item">
			<div className="pg-mobile-trade-item__row">
				<div className="pg-mobile-trade-item__row__block">
					<p>{marketName}</p>
					<div
						className="pg-mobile-trade-item__row__block__order-type"
						style={getTypeBackgroundColor(trade.taker_type)}
					>
                        <span style={{ color: setTradeColor(trade.taker_type).color, fontSize: '10px', fontWeight: 400 }} >
							{orderType}
						</span>
					</div>
				</div>
                <div className="pg-mobile-trade-item__row__block-time">
					<div className="pg-mobile-trade-item__row__block__value">
						<span className="mr-2">{orderDate}</span>
						<span>{orderTime}</span>
					</div>
				</div>
			</div>
			<div className="pg-mobile-trade-item__row justify-content-around">
				<div className="pg-mobile-trade-item__row__block-top">
					<span>{intl.formatMessage({ id: 'page.mobile.orders.header.price' })} {priceUnit && `(${priceUnit})`}</span>
					<span className="pg-mobile-trade-item__row__block__value">
						<Decimal fixed={currentMarket.price_precision}>{trade.price}</Decimal>
					</span>
				</div>
				<div className="pg-mobile-trade-item__row__block-top">
                    <span>{intl.formatMessage({ id: 'page.mobile.orders.header.amount' })} {amountUnit && `(${amountUnit})`}</span>
					<span className="pg-mobile-trade-item__row__block__value">
						{trade.amount}
					</span>
				</div>
              
                

				
			</div>
            <div className="pg-mobile-trade-item__row__block-total">
					<span>{intl.formatMessage({ id: 'page.body.trade.header.newOrder.content.total' })}</span>
					<span className="pg-mobile-trade-item__row__block__value">
						{trade.total}
					</span>
				</div>
		</div>
	);
};

export const TradeItem = React.memo(TradeItemComponent);
