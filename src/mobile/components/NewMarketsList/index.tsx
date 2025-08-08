import { Market } from 'modules';
import React, { useState, useEffect } from 'react';
import { RowTable } from './RowTable';
import { useDispatch, useSelector } from 'react-redux';
import { selectHiddenMarketList } from 'modules/plugins/markettime/selectors';
import { fetchhiddenMarketList } from 'modules/plugins/markettime/actions';
import { HiddenRowtable } from './HiddenRowtable';

interface ListMarket {
    listMarket: Market[];
    childOfTBody?: React.ReactNode;
    childOfTHead?: React.ReactNode;
    isShowTHead: Boolean;
    onchangeFavorite?: () => void;
    hideFavorite?: boolean;
}

export const MarketList: React.FC<ListMarket> = ({
    listMarket,
    childOfTHead,
    childOfTBody,
    isShowTHead,
    onchangeFavorite,
    hideFavorite,
}) => {
    const dispatch = useDispatch();
    const favoritemMarketsLocal = JSON.parse(localStorage.getItem('favourites_markets') || '[]');
    const [listFavorite, setListFavorite] = useState(favoritemMarketsLocal);
    const hiddenMarkets = useSelector(selectHiddenMarketList);
    useEffect(() => {
        const favoritemMarketsLocal = JSON.parse(
            localStorage.getItem('favourites_markets') || '[]',
        );
        setListFavorite(favoritemMarketsLocal);
    }, [listMarket]);
    React.useEffect(() => {
        dispatch(fetchhiddenMarketList());
    }, []);
    const changeFavorite = () => {
        if (onchangeFavorite) {
            onchangeFavorite();
        }

        const favoritemMarketsLocalTmp = JSON.parse(
            localStorage.getItem('favourites_markets') || '[]',
        );
        setListFavorite(favoritemMarketsLocalTmp);
    };

    const getHiddenMarketStartTime = (marketId: string) => {
        return hiddenMarkets.find(market => market.marketId === marketId)?.startTime;
    };

    const renderRowTable = () => {
        return listMarket.map((e, index) =>
            e.state !== 'hidden' ? (
                <RowTable
                    hideFavorite={hideFavorite ? true : false}
                    key={index}
                    market={e}
                    onchangeFavorite={changeFavorite}
                    favorites={listFavorite.find(f => f === e.id)}
                />
            ) : (
                <HiddenRowtable
                    hideFavorite={hideFavorite ? true : false}
                    key={index}
                    market={e}
                    startTime={getHiddenMarketStartTime(e.id) as string}
                    onchangeFavorite={changeFavorite}
                    favorites={listFavorite.find(f => f === e.id)}
                />
            ),
        );
    };

    return (
        <div className='td-mobile-cpn-market-list'>
            <table>
                {isShowTHead ? <thead>{childOfTHead}</thead> : ''}

                <tbody className='td-mobile-cpn-market-list__body__markets'>
                    {childOfTBody}
                    {renderRowTable()}
                </tbody>
            </table>
        </div>
    );
};
