import * as React from 'react';
import { OrdersTable } from 'mobile/components/OrdersTable';

const OrdersMobileScreenComponent: React.FC = () => {
	return (
		<div className="pg-mobile-orders-screen">
			<OrdersTable />
		</div>
	);
};

export const OrdersMobileScreen = React.memo(OrdersMobileScreenComponent);
