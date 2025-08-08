import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import { Market, marketsFetch, selectMarkets, setCurrentMarket } from '../../modules';
import appRouter from 'routes/AppRoute';

interface TradeListProps {
    currency_id: string;
}

export const TradeList: React.FC<TradeListProps> = (props: TradeListProps) => {
    const { currency_id } = props;

    const markets = useSelector(selectMarkets);
    const dispatch = useDispatch();
    const dispatchFetchMarkets = React.useCallback(() => dispatch(marketsFetch()), [dispatch]);
    React.useEffect(() => {
        dispatchFetchMarkets();
    }, [dispatchFetchMarkets]);

    return (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, columnGap: 5 }}>
            {markets
                .filter(market => market.base_unit.toLowerCase() === currency_id.toLowerCase())
                .map(market => (
                    <span
                        key={market.id}
                        style={{
                            color: '#fff',
                            backgroundColor: 'rgba(var(--rgb-primary-color), 0.3)',
                            borderRadius: '4px',
                            padding: '3px 3px',
                            transition: 'all 0.3s',
                            cursor: 'pointer',
                            textAlign: 'center',
                        }}
                        onClick={() => appRouter.redirectToTrading(market.id)}
                    >
                        {market.name}
                    </span>
                ))}
        </div>
    );
};
