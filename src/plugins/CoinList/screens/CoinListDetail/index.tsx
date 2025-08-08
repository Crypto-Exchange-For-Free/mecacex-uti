import { Breadcrumb } from 'antd';
import { EmptyData, LoadingGif } from 'components';
import Precision from 'enums/Precision';
import { setDocumentTitle } from 'helpers';
import { useCurrenciesFetch, useMarketsFetch, useMarketsTickersFetch } from 'hooks';
import useDeepEffect from 'hooks/useDeepEffect';
import { useTranslate } from 'hooks/useTranslate';
import { isEqual } from "lodash";
import toNumber from 'lodash/toNumber';
import {
    coinListDetailFetch,
    selectCoinListDetail,
    selectCurrencies,
    selectMarkets,
    selectMarketTickers,
} from 'modules';
import { CoinListSocial } from "plugins/CoinList/components";
import { DiscoverList } from 'plugins/CoinList/components/DiscoverList';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useParams } from 'react-router';
import appRouter from 'routes/AppRoute';
import React, { useCallback } from 'react';

const skeletonMarket = {
    id: 'default',
    name: 'default',
    base_unit: 'default',
    quote_unit: 'default',
    min_price: '1',
    max_price: '1',
    min_amount: '1',
    amount_precision: 2024,
    price_precision: 2024,
    state: 'active',
    filters: [],
};

const skeletonMarketTicker = {
    amount: '0.0',
    avg_price: '0.0',
    high: '0.0',
    last: '0.0',
    low: '0.0',
    open: '0.0',
    price_change_percent: '+0.0%',
    volume: '0.0',
};

export function CoinListDetail() {
    const dispatch = useDispatch();
    const translate = useTranslate();
    const history = useHistory();

    const { currencyId } = useParams<{ currencyId: string }>();

    const currencies = useSelector(selectCurrencies, isEqual);
    const markets = useSelector(selectMarkets, isEqual);
    const marketTickers = useSelector(selectMarketTickers, isEqual);
    const { coinListDetail: coinDetail, status } = useSelector(selectCoinListDetail, isEqual);

    useMarketsFetch();
    useMarketsTickersFetch();
    useCurrenciesFetch();

    const currencyInfo = currencies.find(currency => currency.id === currencyId);
    const market = markets.find(market => market.id === `${currencyId}usdt`) || skeletonMarket;
    const marketTicker = marketTickers[market.id] || skeletonMarketTicker;
    const marketsByCurrencyId = markets.filter(market => market.base_unit === currencyId);
    const marketInfo = {
        ...market,
        ...marketTicker,
    };
    const percentageColorStyle = (percent: number) =>
        percent < 0 ? 'var(--system-red)' : 'var(--green)';

    useDeepEffect(() => {
        dispatch(coinListDetailFetch(currencyId));
        if (status === 'success')
            setDocumentTitle(`${currencyId.toUpperCase()} | ${currencyInfo?.name}`);
    }, [currencyId]);

    const breadCrumbs = [
        {
            url: '/',
            title: translate('page.homepage.title'),
        },
        {
            url: '/coin-list',
            title: translate('page.coinList.title'),
        },
        {
            url: `/coin-list/detail/${currencyId}`,
            title: `${currencyInfo?.name} (${currencyId})`,
        },
    ];

    const coinTableContent = [
        {
            label: translate('page.coinList.detail.table.currencyName'),
            value: currencyInfo?.name,
        },
        {
            label: translate('page.coinList.detail.table.withdrawStatus'),
            value: currencyInfo?.withdrawal_enabled
                ? translate('page.ieo.detail.buyIeo.balance.available')
                : translate('kyc.screen.verify.btn.Unavailable'),
        },
        {
            label: translate('page.coinList.detail.table.releaseDate'),
            value: coinDetail?.releaseDate?.toString().substring(0, 10) ?? "-",
        },
        {
            label: translate('page.coinList.detail.table.depositStatus'),
            value: currencyInfo?.deposit_enabled
                ? translate('page.ieo.detail.buyIeo.balance.available')
                : translate('kyc.screen.verify.btn.Unavailable'),
        },
        {
            label: translate('page.coinList.detail.table.issuePrice'),
            value: currencyInfo?.price + ' USDT',
        },
        {
            label: translate('page.coinList.detail.table.maximumSupply'),
            value: toNumber(coinDetail?.maximumSupply),
        },
        {
            label: translate('page.coinList.detail.table.blockchainType'),
            value: coinDetail?.blockchainType ?? "Mainnet",
        },
        {
            label: translate('page.coinList.detail.table.blockchainExplorer'),
            value: coinDetail?.blockchainExplorerDisplay ?? currencyInfo?.name,
            url: coinDetail?.blockchainExplorerUrl ?? "https://mecacex.com/",
        },
    ];

    const CoinListDetailBody = () => {
        const coinPrice =
            marketInfo.id === 'default'
                ? currencies.find(currency => currency.id === currencyId)?.price
                : parseFloat(toNumber(marketInfo.last).toFixed(currencyInfo?.precision ?? 6));
        const priceChangePercentNumber = toNumber(
            marketTicker.price_change_percent.slice(
                0,
                marketTicker.price_change_percent.length - 1,
            ),
        );

        return (
            <>
                <div className='coin-list-detail-screen__info'>
                    <img
                        src={currencyInfo?.icon_url}
                        alt='icon'
                        className='coin-list-detail-screen__info__icon'
                    />
                    <div className='coin-list-detail-screen__info__content'>
                        <div className='coin-list-detail-screen__info__content__currency-id'>
                            {coinDetail.currencyId.toUpperCase()}
                        </div>
                        <div className='coin-list-detail-screen__info__content__market-price'>
                            {coinPrice}$
                        </div>
                        <div
                            className='coin-list-detail-screen__info__content__percentage'
                            style={{ color: percentageColorStyle(priceChangePercentNumber) }}
                        >
                            {marketInfo.price_change_percent}
                        </div>
                        <div className='coin-list-detail-screen__info__content__currency-name'>
                            {currencyInfo?.name}
                        </div>
                    </div>
                    <div className='coin-list-detail-screen__info__url-container'>
                        <a
                            href={coinDetail?.officialWebsite}
                            className='coin-list-detail-screen__info__official-website'
                            target='blank'
                        >
                            {translate('page.coinList.detail.officialWebsite')}
                        </a>
                    </div>
                </div>
                <div className="coin-list-detail-screen__title">
                    <div className="coin-list-detail-screen__title__content">
                        {coinDetail?.title}
                    </div>
                    <CoinListSocial tokenSocials={coinDetail.tokenSocials} />
                </div>
                {/* <div className="coin-list-detail-screen__register">Register</div> */}
                <div className='coin-list-detail-screen__subtitle'>
                    {translate('page.coinList.detail.quickInfo')} {currencyInfo?.name}
                </div>
                <div className='coin-list-detail-screen__information'>{coinDetail?.information}</div>
                <div className='coin-list-detail-screen__table'>
                    {coinTableContent.map(item => {
                        if (item.url)
                            return (
                                <div
                                    className='coin-list-detail-screen__table__item'
                                    key={item.label}
                                >
                                    <div className='coin-list-detail-screen__table__item__label'>
                                        {item.label}
                                    </div>
                                    <a
                                        className='coin-list-detail-screen__table__item__value'
                                        target='blank'
                                        href={item.url}
                                    >
                                        {item.value}
                                    </a>
                                </div>
                            );
                        else
                            return (
                                <div
                                    className='coin-list-detail-screen__table__item'
                                    key={item.label}
                                >
                                    <div className='coin-list-detail-screen__table__item__label'>
                                        {item.label}
                                    </div>
                                    <div className='coin-list-detail-screen__table__item__value'>
                                        {item.value}
                                    </div>
                                </div>
                            );
                    })}
                </div>
                <div className='coin-list-detail-screen__title'>
                    {translate('page.coinList.marketTrading.title')}
                </div>
                <div className='coin-list-detail-screen__market-list'>
                    {marketsByCurrencyId?.map(market => {
                        const marketTicker = marketTickers[market.id] || skeletonMarketTicker;
                        const priceChangePercentNumber = toNumber(
                            marketTicker.price_change_percent.slice(
                                0,
                                marketTicker.price_change_percent.length - 1,
                            ),
                        );
                        return (
                            <div
                                key={market.id}
                                className='coin-list-detail-screen__market-list__item'
                            >
                                <div className='coin-list-detail-screen__market-list__item__pair'>
                                    <div className='coin-list-detail-screen__market-list__item__pair__base'>
                                        {market.base_unit.toUpperCase()}
                                    </div>
                                    <div className='coin-list-detail-screen__market-list__item__pair__quote'>
                                        /{market.quote_unit.toUpperCase()}
                                    </div>
                                </div>
                                <div className='coin-list-detail-screen__market-list__item__price'>
                                    $
                                    {parseFloat(
                                        toNumber(marketTicker.last).toFixed(
                                            currencyInfo?.precision ?? Precision.DEFAULT,
                                        ),
                                    )}
                                </div>
                                <div
                                    className='coin-list-detail-screen__market-list__item__percentage'
                                    style={{
                                        color: percentageColorStyle(priceChangePercentNumber),
                                    }}
                                >
                                    {marketTicker.price_change_percent}
                                </div>
                                <div
                                    className='coin-list-detail-screen__market-list__item__button'
                                    onClick={() => appRouter.redirectToTrading(market.id)}
                                >
                                    {translate('page.coinList.marketTrading.tradeButton')}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </>
        );
    };

    const renderCoinDetailBody = useCallback(() => {
        switch (status) {
            case 'success':
                return <CoinListDetailBody />
            case 'failure':
                return (
                    <div
                        style={{
                            marginTop: 60,
                            color: 'var(--system-text-white-color) !important',
                        }}
                    >
                        <EmptyData />
                    </div>
                )
            default:
                return <LoadingGif />
        }
    }, [status, coinDetail])

    return (
        <div className='coin-list-detail-screen'>
            <div className='coin-list-detail-screen__container'>
                <Breadcrumb>
                    {breadCrumbs.map((item, index) => (
                        <Breadcrumb.Item key={item.title}>
                            <span
                                onClick={() =>
                                    index < breadCrumbs.length - 1 &&
                                    history.push({ pathname: item.url })
                                }
                                style={{ cursor: 'pointer' }}
                            >
                                {item.title}
                            </span>
                        </Breadcrumb.Item>
                    ))}
                </Breadcrumb>
                {renderCoinDetailBody()}
            </div>
            <DiscoverList />
        </div>
    );
}
