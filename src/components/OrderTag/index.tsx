import classNames from 'classnames';
import React from 'react';

type OrderSide = 'buy' | 'sell';
interface OrderTagProps extends React.HTMLAttributes<HTMLSpanElement> {
	/* The `type: 'asks' | 'bids';`
	asks same sell, bids same buy
	. */
	type: OrderSide;
}
/**
 * The OrderTag function is a TypeScript React component that renders a span element.
 * @param {OrderTagProps} props - The `props` parameter in the `OrderTag` function represents the
 * properties that are passed to the `OrderTag` component. These properties can include data or
 * configuration settings that the component needs to render correctly. The `OrderTagProps` type likely
 * defines the shape of the properties that can be passed
 * @returns A `<span>` element is being returned.
 */
const OrderTag = ({ className, type, ...defaultProps }: OrderTagProps) => {
	className = classNames(
		'order-tag',
		{
			['bids']: type === 'buy',
			['asks']: type === 'sell',
		},
		className,
	);
	return <span className={className} {...defaultProps} />;
};

export default OrderTag;
