import { TradingChart } from 'containers';
import React from 'react';
import TradeTabOrderHistory from './TradeTabOrderHistory';

const TradingTab = () => {
	return (
		<React.Fragment>
			<div
				style={{
					height: 500,
				}}
			>
				<TradingChart hideHeaderContent />
			</div>

			<TradeTabOrderHistory />
		</React.Fragment>
	);
};

export default TradingTab;
