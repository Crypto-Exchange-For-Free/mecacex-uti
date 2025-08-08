import classNames from 'classnames';
import { Market } from 'modules';
import React from 'react';
import { FaRegStar, FaStar } from 'react-icons/fa';
import { useDispatch, useSelector } from 'react-redux';
import { setCurrentMarket } from '../../../modules/public/markets';
import appRouter from 'routes/AppRoute';
import { useTranslate } from 'hooks/useTranslate';
import CountdownComponent from 'components/CountdownComponent';
interface MarketItem {
    market: Market;
    startTime: string;
    favorites?: any;
    onchangeFavorite: () => void;
    hideFavorite?: boolean;
}

export const HiddenRowtable: React.FC<MarketItem> = ({
    market,
    startTime,
    favorites,
    onchangeFavorite,
    hideFavorite,
}) => {
    const dispatch = useDispatch();
    const translate = useTranslate();

    const redirectToTrading = paramMarket => {
        dispatch(setCurrentMarket(paramMarket));
        appRouter.redirectToTrading(paramMarket, true);
    };



    const classOfFavorites = classNames('pr-1 pl-1', {
        'td-mobile-cpn-market-list__body__markets__item__start-favorites': favorites,
        'd-none': hideFavorite,
    });

    const setListFavorites = (id: string) => {
        const local = localStorage.getItem('favourites_markets') || '[]';
        const favouritesMarkets = JSON.parse(local);

        const foundFavoriteMarketIndex = favouritesMarkets.findIndex(
            (marketId: string) => marketId.toLowerCase() === id.toLowerCase(),
        );
        if (foundFavoriteMarketIndex >= 0) {
            favouritesMarkets.splice(foundFavoriteMarketIndex, 1);
            localStorage.setItem('favourites_markets', JSON.stringify(favouritesMarkets));
        } else {
            favouritesMarkets.push(id);
            localStorage.setItem('favourites_markets', JSON.stringify(favouritesMarkets));
        }
        // tslint:disable-next-line: no-unused-expression
        onchangeFavorite();
    };

    return (
        <tr className='td-mobile-cpn-market-list__body__markets__item'>
            <td onClick={() => (hideFavorite ? redirectToTrading(market) : {})}>
                <div className='d-flex flex-row align-items-center'>
                    <div className={classOfFavorites} onClick={() => setListFavorites(market.id)}>
                        {
                            favorites
                            ? <FaStar className='td-mobile-cpn-market-list__body__markets__item__start-favorites--checked' />
                            : <FaRegStar className='td-mobile-cpn-market-list__body__markets__item__start-favorites' />
                        }
                    </div>
                    <div
                        className='td-mobile-cpn-market-list__body__markets__item__pairs'
                        onClick={() => redirectToTrading(market)}
                    >
                        <div>
                            <span className='td-mobile-cpn-market-list__body__markets__item__pairs__first'>
                                {market.name.split('/')[0]}
                            </span>
                            <span className='td-mobile-cpn-market-list__body__markets__item__pairs__second'>
                                /{market.name.split('/')[1]}
                            </span>
                        </div>
                    </div>
                </div>
            </td>

            <td>
            
            </td>
            <td>
              <CountdownComponent date={startTime}/>
            </td>
        </tr>
    );
};
