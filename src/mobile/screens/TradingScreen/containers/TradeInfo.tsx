import { Drawer } from 'antd';
import ToggleIcon from 'assets/icons/ToggleIcon';
import classNames from 'classnames';
import { Decimal } from 'components';
import { FavoriteIcon } from 'components/Icons/FavoriteIcon';
import Precision from 'enums/Precision';
import { formatNumber } from 'helpers';
import { useTranslate } from 'hooks/useTranslate';
import get from 'lodash/get';
import isEqual from 'lodash/isEqual';
import toListSvg from 'mobile/assets/icons/Trading/toList.svg';
import { NewAllMarketList } from 'mobile/components';
import SearchMarket from 'mobile/components/SearchMarket';
import { selectCurrentMarket, selectMarketTickers, Ticker } from 'modules';
import React from 'react';
import { useSelector } from 'react-redux';

const defaultTicker = {
    amount: 0,
    low: 0,
    last: 0,
    high: 0,
    volume: 0,
    price_change_percent: '+0.00%',
};

const FavoriteIconWrapper: React.FC = () => {
    const [favoriteKeyState, setFavoriteKeyState] = React.useState<string[]>(() => {
        const listFavoriteKey = JSON.parse(
            localStorage.getItem('favourites_markets') || '[]',
        ) as string[];
        return listFavoriteKey;
    });
    const currentMarket = useSelector(selectCurrentMarket);

    const handleSelectFavorite = () => {
        if (currentMarket) {
            let favorites: string[] = [];
            if (favoriteKeyState.includes(currentMarket.id)) {
                favorites = favoriteKeyState.filter(item => item !== currentMarket.id);
                setFavoriteKeyState(favorites);
            } else {
                favorites = [...favoriteKeyState].concat([currentMarket.id]);
                setFavoriteKeyState(favorites);
            }

            localStorage.setItem('favourites_markets', JSON.stringify(favorites));
        }
    };

    return (
        <div className='d-inline-block td-mobile-cpn-current-market-info__header__option'>
            <FavoriteIcon
                onClick={handleSelectFavorite}
                active={currentMarket && favoriteKeyState.includes(currentMarket.id)}
            />
        </div>
    );
};

const TradeInfo: React.FC = () => {
    const translate = useTranslate();
    const [showDrawer, setShowDrawer] = React.useState(false);
    const currentMarket = useSelector(selectCurrentMarket, isEqual);
    const marketTickers = useSelector(selectMarketTickers, isEqual);
    const [textSearch, setTextSearch] = React.useState('');
    const [isExpended, setIsExpended] = React.useState(false);

    if (!currentMarket) {
        return null;
    }

    const getTickerValue = (value: keyof Ticker): string => {
        return String((marketTickers[currentMarket.id] || defaultTicker)[value]);
    };

    const isPositive = currentMarket && /\+/.test(getTickerValue('price_change_percent'));
    const cls = isPositive ? 'positive' : 'negative';

    const renderMarketName = (name: string) => {
        const [first, second] = name.toUpperCase().split('/');
        return (
            <>
                <span className='td-mobile-cpn-current-market-info__name__first'>{first}</span>
                <span>/</span>
                <span className='td-mobile-cpn-current-market-info__name__second'>{second}</span>
            </>
        );
    };

    const formatValueDisplay = (value: string, precision: number) => {
        return formatNumber(Decimal.formatRemoveZero(value, precision));
    };
    const headerInfoClassName = classNames(
        'd-flex td-mobile-cpn-current-market-info__header__info justify-content-between',
        { ['expended']: isExpended },
    );

    const precision = get(currentMarket, 'price_precision', Precision.DEFAULT);
    return (
        <div className='td-mobile-cpn-current-market-info'>
            <Drawer
                className='td-mobile-cpn-current-market-info__drawer'
                visible={showDrawer}
                onClose={() => setShowDrawer(false)}
                placement='left'
                width='85%'
            >
                <div className='mt-5 mb-2 td-mobile-cpn-current-market-info__drawer__header d-flex align-items-center'>
                    <h4 className='mb-0'>
                        {translate('page.body.trade.header.listMarkets.title')}
                    </h4>
                    <SearchMarket setTextSearch={setTextSearch} />
                </div>
                <NewAllMarketList
                    pagination={false}
                    valueSearch={textSearch}
                    setValueSearch={setTextSearch}
                />
            </Drawer>
            <div className='td-mobile-cpn-current-market-info__header'>
                <div className=' d-flex'>
                    <div className='td-mobile-cpn-current-market-info__header__left d-flex flex-fill align-items-center'>
                        <div onClick={() => setShowDrawer(true)}>
                            <img className='mr-3' src={toListSvg} alt='' />
                        </div>
                        <span className='td-mobile-cpn-current-market-info__header__name mr-2'>
                            {currentMarket && renderMarketName(currentMarket.name)}
                        </span>
                        <span
                            className={`td-mobile-cpn-current-market-info__header__percent td-mobile-cpn-current-market-info__header__percent--${cls}`}
                        >
                            {getTickerValue('price_change_percent')}
                        </span>
                    </div>
                    <div className='td-mobile-cpn-current-market-info__header__right d-flex justify-content-end flex-fill align-items-center'>
                        {!isExpended && (
                            <div
                                className={`mr-2 td-mobile-cpn-current-market-info__header__percent--${cls} td-mobile-cpn-current-market-info__header__price__value`}
                            >
                                {formatValueDisplay(getTickerValue('last'), precision)}
                            </div>
                        )}

                        <FavoriteIconWrapper />
                        <ToggleIcon
                            className='ml-2'
                            height={19}
                            expend={isExpended}
                            onClick={() => setIsExpended(!isExpended)}
                        />
                    </div>
                </div>
                <div className={headerInfoClassName}>
                    <div className='td-mobile-cpn-current-market-info__header__price'>
                        <div className='td-mobile-cpn-current-market-info__header__price__title'>
                            {translate('page.body.wallets.table.price')}
                            {`(${currentMarket.quote_unit.toUpperCase()})`}
                        </div>
                        <div
                            className={`td-mobile-cpn-current-market-info__header__percent--${cls} td-mobile-cpn-current-market-info__header__price__value`}
                        >
                            {formatValueDisplay(getTickerValue('last'), precision)}
                        </div>
                    </div>

                    <div className='td-mobile-cpn-current-market-info__header__change'>
                        <div className='td-mobile-cpn-current-market-info__header__change__item'>
                            <span className=''>24h High</span>
                            <span className=''>
                                {formatValueDisplay(getTickerValue('high'), precision)}
                            </span>
                        </div>

                        <div className='td-mobile-cpn-current-market-info__header__change__item'>
                            <span className=''>24h Low</span>
                            <span className=''>
                                {formatValueDisplay(getTickerValue('low'), precision)}
                            </span>
                        </div>
                        <div className='td-mobile-cpn-current-market-info__header__change__item'>
                            <span className=''>
                                24h Volume ({currentMarket.quote_unit.toUpperCase()})
                            </span>
                            <span className=''>
                                {formatValueDisplay(getTickerValue('volume'), precision)}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default React.memo(TradeInfo, isEqual);
