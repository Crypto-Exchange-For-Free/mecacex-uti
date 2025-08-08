import { languages } from 'api';
import { MarketDepthsComponent, TradingChart } from 'containers';
import { useMarketsFetch, useMarketsTickersFetch, useRangerConnectFetch } from 'hooks';
import {
	LanguageCode,
	changeLanguage,
	initialChangeLanguageState,
	klineUpdatePeriod,
	klineUpdateTimeRange,
	selectKline,
	selectMarkets,
	setCurrentMarket,
} from 'modules';
import ms from 'ms';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';

function useQuery() {
	const { search } = useLocation();

	return React.useMemo(() => new URLSearchParams(search), [search]);
}

function setCssTextStyle(el, style, value) {
	var result = el.style.cssText.match(new RegExp('(?:[;\\s]|^)(' + style.replace('-', '\\-') + '\\s*:(.*?)(;|$))')),
		idx;
	if (result) {
		idx = result.index + result[0].indexOf(result[1]);
		el.style.cssText =
			el.style.cssText.substring(0, idx) + style + ': ' + value + ';' + el.style.cssText.substring(idx + result[1].length);
	} else {
		el.style.cssText += ' ' + style + ': ' + value + ';';
	}
}

const renderTrading = (chartMode: string) => {
	switch (chartMode) {
		case 'trading_view':
			return <TradingChart hideHeaderContent />;

		case 'depth':
			return <MarketDepthsComponent />;

		default:
			return null;
	}
};

export const AppChart: React.FC = () => {
	useMarketsFetch();
	useMarketsTickersFetch();
	useRangerConnectFetch();

	const query = useQuery();
	const dispatch = useDispatch();
	const markets = useSelector(selectMarkets);
	const kline = useSelector(selectKline);
	const [isLoading, setIsLoading] = React.useState(true);

	const queryLang = query.get('lang') as LanguageCode | null;
	const queryMarket = query.get('market');
	const queryTimeFrame = query.get('time_frame') || '15m';
	const queryScreenHeight = query.get('height') || '600px';
	const queryScreenWidth = query.get('width') || '300px';

	const MODES = ['trading_view', 'depth'];
	const queryChartMode = query.get('chart_mode') || MODES[0];
	const chartMode = MODES.includes(queryChartMode) ? queryChartMode : MODES[0];

	React.useEffect(() => {
		// Custom Length HTML
		const html = document.getElementsByTagName('html')[0];
		setCssTextStyle(html, 'height', `${queryScreenHeight} !important`);
		html.style.width = queryScreenWidth;
		// Add id body
		document.getElementsByTagName('body')[0].classList.add('app-mode');
	}, []);

	React.useEffect(() => {
		if (queryLang) {
			dispatch(changeLanguage(languages.includes(queryLang) ? queryLang : initialChangeLanguageState.lang));
		}
	}, [queryLang]);

	React.useEffect(() => {
		if (queryTimeFrame) {
			dispatch(klineUpdatePeriod(queryTimeFrame));
			const now = Date.now();
			const queryTimeFrameMs = ms(queryTimeFrame) * 32;
			const from = parseInt((((now - queryTimeFrameMs) / 1000) as unknown) as string);
			const to = parseInt(((now / 1000) as unknown) as string);

			dispatch(
				klineUpdateTimeRange({
					from,
					to,
				}),
			);
		}
	}, [queryTimeFrame]);

	React.useEffect(() => {
		if (kline.period && kline.range) {
			setIsLoading(false);
		}
	}, [kline.period, kline.range]);

	React.useEffect(() => {
		if (queryMarket) {
			const market = markets.find(m => m.id === queryMarket);
			if (market) {
				dispatch(setCurrentMarket(market));
			}
		}
	}, [markets.length, query]);

	return (
		<div
			className="td-pg-app-chart td-pg-trading"
			style={{
				height: queryScreenHeight,
				width: queryScreenWidth,
			}}
		>
			{isLoading ? null : renderTrading(chartMode)}
		</div>
	);
};
