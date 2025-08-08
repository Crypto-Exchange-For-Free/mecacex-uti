import { incrementalOrderBook } from 'api';
import searchSvg from 'assets/images/trading/search.svg';
import classnames from 'classnames';
import { Decimal } from 'components';
import { getUrlPart, setDocumentTitle } from 'helpers';
import cloneDeep from 'lodash/cloneDeep';
import get from 'lodash/get';
import {
    depthFetch,
    Market,
    marketsFetch,
    selectCurrentMarket,
    selectMarkets,
    selectMarketTickers,
    setCurrentMarket,
    setCurrentPrice,
} from 'modules';
// import { rangerConnectFetch } from 'modules/public/ranger';
import { FavoriteIcon } from 'components/Icons/FavoriteIcon';
import { selectRanger } from 'modules/public/ranger/selectors';
import * as React from 'react';
import isEqual from 'react-fast-compare';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import appRouter from 'routes/AppRoute';
import { MarketsListTrading } from './MarketsListTrading';
import { MarketTradingStyle, SearchBlockStyle, StarBlockStyle } from './styles';
import useDeepEffect from 'hooks/useDeepEffect';
import { useTranslate } from 'hooks/useTranslate';
import { Sizeptions, useResize } from 'hooks/useResize';
import { CloseIcon } from 'assets/icons';
import { selectMemeMarketList } from 'modules/plugins/markettime/selectors';

interface ObjDropdownState {
    childActiveKey: string;
}

interface CheckedDropdownState {
    [key: string]: ObjDropdownState;
}

interface StarItem {
    key: string;
    listKeyDropDown?: string[];
}
const LIST_KEY_FIAT_DROPDOWN = [ "DAI","KAS", "SOL", "TRX", "LTC", "DOGE", "BNB" ]; // add dropdown other
const OTHER = LIST_KEY_FIAT_DROPDOWN.length > 0  ?  [{
    key: 'OTHER',
    listKeyDropDown: LIST_KEY_FIAT_DROPDOWN,
}]: []
const STAR_LIST_INFO: StarItem[] = [
    {
        key: 'ALL',
    },
    {
        key: 'UPCOMING',
    },
    {
        key: 'MEME',
    },
    {
        key: 'USDT',
    },
    {
        key: 'USDC',
    },
    {
        key: 'BTC',
    },
    {
        key: 'ETH',
    },
    ...OTHER
];
const POSITION_ADD_PAIR = STAR_LIST_INFO.length - 1;
const HIDDEN_STATUS = 'hidden';
const WIDTH_EACH_PAIR=45;
const FIX_PAIR_WIDTH=WIDTH_EACH_PAIR * STAR_LIST_INFO.length;

const MarketTradingContainer: React.FC = () => {
    const dispatch = useDispatch();
    const translate = useTranslate();
    const { market: marketIdFromUrl } = useParams<{ market: string }>();
    const markets = useSelector(selectMarkets, isEqual);
    const currentMarket = useSelector(selectCurrentMarket);
    const rangerState = useSelector(selectRanger);
    const tickers = useSelector(selectMarketTickers, isEqual);
    const memeMarkets = useSelector(selectMemeMarketList, isEqual);
    const [searchFieldState, setSearchFieldState] = React.useState<string>('');
    const [starSelectedState, setStarSelectedState] = React.useState<string>('USDT');
    const [checkedDropdownState, setCheckedDropdownState] = React.useState<CheckedDropdownState>(
        {},
    );
    const [favoriteKeyState, setFavoriteKeyState] = React.useState<string[]>([]);
    const [radioSelectedState, setRadioSelectedState] = React.useState<'change' | 'volume'>(
        'change',
    ); 
    const getIsOther = (key: string)=> {
        return key === "OTHER";
    }
    const [startList, setStartList] = React.useState(STAR_LIST_INFO);
    const ref = React.useRef<HTMLDivElement>(null);
    const pairListWidth = useResize(ref, Sizeptions.ElementWidth)
    const [pairToAdd, setSairToAdd] = React.useState(0);
    const [isCheckedListSize, setIsCheckedListSize] = React.useState(false);
    React.useEffect(()=> {
        if(pairListWidth && !isCheckedListSize){
            setIsCheckedListSize(true);
            const emptySpaceWidth = pairListWidth && pairListWidth - FIX_PAIR_WIDTH;
            const calculatedPairToAdd =  emptySpaceWidth &&  Math.floor(emptySpaceWidth / WIDTH_EACH_PAIR);
            if(calculatedPairToAdd > 0){
                setSairToAdd(calculatedPairToAdd);
                const newStarList = [...STAR_LIST_INFO.slice(0, POSITION_ADD_PAIR), ...LIST_KEY_FIAT_DROPDOWN.slice(-calculatedPairToAdd)?.map(item => ({key: item})), ...STAR_LIST_INFO.slice( POSITION_ADD_PAIR)];
                setStartList( newStarList );
            }
        }
            
    }, [pairListWidth])
    React.useEffect(() => {
        //load favourites_markets
        const listFavoriteKey = JSON.parse(
            localStorage.getItem('favourites_markets') || '[]',
        ) as string[];
        if (listFavoriteKey.length) {
            setFavoriteKeyState(listFavoriteKey);
        }

        setDocumentTitle(translate('page.trading.documentTitle'));
        const { connected, withAuth } = rangerState;

        if (markets.length < 1) {
            dispatch(marketsFetch());
        }

        if (currentMarket && !incrementalOrderBook()) {
            dispatch(depthFetch(currentMarket));
        }

        // if (!connected) {
        // 	dispatch(rangerConnectFetch({ withAuth: userLoggedIn }));
        // }

        // if (userLoggedIn && !withAuth) {
        // 	dispatch(rangerConnectFetch({ withAuth: userLoggedIn }));
        // }

        return () => {
            dispatch(setCurrentPrice(undefined));
        };
    }, []);

    React.useEffect(() => {
        localStorage.setItem('favourites_markets', JSON.stringify(favoriteKeyState));
    }, [favoriteKeyState.length]);

    // React.useEffect(() => {
    // 	if (userLoggedIn) {
    // 		dispatch(rangerConnectFetch({ withAuth: userLoggedIn }));
    // 	}
    // }, [userLoggedIn]);

    React.useEffect(() => {
        setMarketFromUrlIfExists();
    }, [markets.length]);

    useDeepEffect(() => {
        if (currentMarket && marketIdFromUrl) {
            const marketNotMatched = marketIdFromUrl !== currentMarket.id.toUpperCase();

            if (marketNotMatched) {
                const marketUrl = markets.find(
                    market => marketIdFromUrl.toLowerCase() === market.id.toLowerCase(),
                );
                appRouter.redirectToTrading(marketUrl || currentMarket);
                if (!incrementalOrderBook()) {
                    dispatch(depthFetch(marketUrl || currentMarket));
                }
            }
        }
    }, [markets, currentMarket, marketIdFromUrl, tickers]);

    React.useEffect(() => {
        if (currentMarket && tickers) {
            setTradingTitle(currentMarket);
        }
    }, [currentMarket, tickers]);

    // tslint:disable-next-line: no-shadowed-variable
    const setMarketFromUrlIfExists = (): void => {
        const urlMarket: string = getUrlPart(2, window.location.pathname);
        const market: Market | undefined = markets.find(item => item.id === urlMarket);

        if (market) {
            dispatch(setCurrentMarket(market));
        }
    };

    const setTradingTitle = (market: Market) => {
        const tickerPrice = tickers[market.id] ? tickers[market.id].last : '0.0';
        document.title = `${Decimal.formatRemoveZero(tickerPrice, market.price_precision)} ${
            market.name
        }`;
    };

    const searchFieldChangeHandler: React.InputHTMLAttributes<HTMLInputElement>['onChange'] = e => {
        setSearchFieldState(e.target.value);
    };
    const clearSearchValue = ()=> {
        setSearchFieldState("");
    }

    const handleChangeRadio = (key: typeof radioSelectedState) => {
        if (key === radioSelectedState) {
            return;
        }
        setRadioSelectedState(key);
    };

    const renderSearch = () => {
        return (
            <SearchBlockStyle className='d-flex'>
                <div className='search-wrapper w-100'>
                    <img className='search-icon' src={searchSvg} />
                    <input
                        className='search-input'
                        type='text'
                        
                        placeholder={translate( 'page.trading.marketTrading.search.placeholder' )}
                        value={searchFieldState}
                        onChange={searchFieldChangeHandler}
                    />
                   <CloseIcon onClick={clearSearchValue} className='search-clear'/>
                </div>
                {/* <div className='select-wrapper flex-fill d-flex align-items-center justify-content-center'>
                    <div
                        className='select-item d-flex align-items-center justify-content-center h-100'
                        onClick={() => handleChangeRadio('change')}
                    >
                        <i className={classnames({ active: radioSelectedState === 'change' })} />
                        <label className='d-flex align-items-center mb-0 mr-2'>
                            {intl.formatMessage({ id: 'page.trading.marketTrading.search.change' })}
                        </label>
                    </div>
                    <div
                        className='select-item d-flex align-items-center justify-content-center h-100'
                        onClick={() => handleChangeRadio('volume')}
                    >
                        <i className={classnames({ active: radioSelectedState === 'volume' })} />
                        <label className='d-flex align-items-center mb-0'>
                            {intl.formatMessage({ id: 'page.trading.marketTrading.search.volume' })}
                        </label>
                    </div>
                </div> */}
            </SearchBlockStyle>
        );
    };

    const getData = () => {
        let data: Market[] = cloneDeep(markets);
        let enableMarket = data.filter(market => market.state?.toLowerCase() !== HIDDEN_STATUS);
        if (starSelectedState === 'ALL') {
            return enableMarket.filter(market =>
                market.name.toLowerCase().includes(searchFieldState.toLowerCase()),
            );
        }

        if (starSelectedState === 'FAVORITE') {
            enableMarket = enableMarket.filter(market => favoriteKeyState.includes(market.id));
        }
      
        if (starSelectedState === 'UPCOMING') {
                enableMarket = data.filter(market => market.state?.toLowerCase() === HIDDEN_STATUS);
        }
        else if (starSelectedState === 'MEME'){
            enableMarket = data.filter(market => memeMarkets.has(market.id) );
        } else {
            const itemStart = startList.find(item => item.key === starSelectedState);
            // tslint:disable-next-line: prefer-conditional-expression
            if (itemStart && itemStart.listKeyDropDown) {
                const searchDropDown = get(
                    checkedDropdownState,
                    `${starSelectedState}.childActiveKey`,
                    '',
                ) as string;

                // tslint:disable-next-line: prefer-conditional-expression
                if (searchDropDown) {
                    enableMarket = enableMarket.filter(market => market.name.split('/')[1] === searchDropDown);
                } else {
                    enableMarket = enableMarket.filter(market =>
                        (itemStart.listKeyDropDown || []).includes(market.name.split('/')[1]),
                    );
                }
            } else {
                enableMarket = enableMarket.filter(
                    market =>
                        market.name.toLowerCase().split('/')[1] === starSelectedState.toLowerCase(),
                );
            }
        }

        return enableMarket.filter(market =>
            market.name.toLowerCase().includes(searchFieldState.toLowerCase()),
        );
    };

    const handleSelectedStar = (key: string) => {
        if (starSelectedState !== key) {
            setStarSelectedState(key);
        }
    };

    const handleSelectFavorite = (id: string) => {
        if (favoriteKeyState.includes(id)) {
            setFavoriteKeyState(favoriteKeyState.filter(item => item !== id));
        } else {
            setFavoriteKeyState([...favoriteKeyState].concat([id]));
        }
    };
    const handleCheckDropdown = (key: string, chillKey: string) => {
        setCheckedDropdownState(prev => ({
            ...prev,
            [key]: {
                childActiveKey: chillKey,
            },
        }));
    };
    const getKeyTranslate = (key: string) => {
        switch(key){
            case "ALL": {
                return translate('page.trading.marketTrading.tab.all')
            }
            case "UPCOMING":{
                return <p className='upcoming-button'>{translate('page.trading.marketTrading.tab.upcoming')}</p>
            }
            default: return key;
        }
    }
    const renderStarList = () => {
        return (
            <StarBlockStyle ref={ref}>
                {startList.map((item, i) => {
                    const { key } = item;
                    const isFavorite = key === 'FAVORITE';

                    const getContent = () => {
                        if (item.listKeyDropDown) {
                            const dropListRemoved = item.listKeyDropDown.slice(0, LIST_KEY_FIAT_DROPDOWN.length - pairToAdd);
                            const dropdownContentElm = (
                                <div className='td-markets-trading-list-dropdown-wrapper'>
                                    <div className='td-markets-trading-list-dropdown'>
                                        {dropListRemoved.map((keyDropdown, j) => (
                                            <div
                                                className='td-markets-trading-list-dropdown__item'
                                                onClick={() => {
                                                    handleCheckDropdown(key, keyDropdown);
                                                }}
                                                key={j}
                                            >
                                                <span>{keyDropdown}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            );

                            return (
                                <React.Fragment>
                                    {get(checkedDropdownState, `${key}.childActiveKey`, null) ||
                                        translate(  'page.trading.marketTrading.tab.more')}
                                    <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>
                                        <path d='M16 9v1.2L12 15l-4-4.8V9h8z'></path>
                                    </svg>
                                    {dropdownContentElm}
                                </React.Fragment>
                            );
                        }

                        return getKeyTranslate(key);
                    };

                    return (
                        <button
                            className={classnames({
                                active: starSelectedState === key,
                                favorite: isFavorite,
                            })}
                            onClick={() => {
                                handleSelectedStar(key)
                                if(!getIsOther(key)){
                                    setCheckedDropdownState({});
                                }
                            }}
                            key={i}
                        >
                            {}
                            {isFavorite ? <FavoriteIcon /> : getContent()}
                        </button>
                    );
                })}
            </StarBlockStyle>
        );
    };

    const dataTable = getData();

    return (
        <MarketTradingStyle>
            {renderSearch()}
            {renderStarList()}
            <MarketsListTrading
                listFavoriteKey={favoriteKeyState}
                onSelectFavorite={handleSelectFavorite}
                type={radioSelectedState}
                data={dataTable}
                starSelectedState={starSelectedState}
            />
        </MarketTradingStyle>
    );
};

export const MarketTrading = MarketTradingContainer;
