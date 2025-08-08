// tslint:disable
import * as React from 'react';
import merge from 'lodash/merge';
import { connect, MapDispatchToPropsFunction, MapStateToProps } from 'react-redux';
import {
  ChartingLibraryWidgetOptions,
  IChartingLibraryWidget,
  LanguageCode,
  widget,
} from '../../charting_library/charting_library.min';
import { stdTimezoneOffset } from '../../helpers';
import {
  KlineState,
  klineUpdatePeriod,
  klineUpdateTimeRange,
  Market,
  MarketsState,
  RootState,
  selectChartRebuildState,
  selectCurrentColorTheme,
  selectCurrentLanguage,
  selectCurrentMarket,
  selectKline,
  selectMarkets,
  selectMarketTickers,
  toggleChartRebuild,
} from '../../modules';
import {
  rangerSubscribeKlineMarket,
  rangerUnsubscribeKlineMarket,
} from '../../modules/public/ranger';
import { periodStringToMinutes } from '../../modules/public/ranger/helpers';
import { HeaderToolbar } from '../HeaderToolbar';
import { CurrentKlineSubscription, dataFeedObject, minutesToResolution, print } from './api';
import { widgetOptions, widgetParams } from './config';
import { getTradingChartTimezone } from './timezones';

interface TradingChartComponentProps {
  hideHeaderContent?: boolean;
}

interface ReduxProps {
  markets: Market[];
  colorTheme: string;
  chartRebuild: boolean;
  currentMarket?: Market;
  tickers: MarketsState['tickers'];
  kline: KlineState;
  lang: string;
}

interface DispatchProps {
  subscribeKline: typeof rangerSubscribeKlineMarket;
  unSubscribeKline: typeof rangerUnsubscribeKlineMarket;
  klineUpdateTimeRange: typeof klineUpdateTimeRange;
  klineUpdatePeriod: typeof klineUpdatePeriod;
  toggleChartRebuild: typeof toggleChartRebuild;
}

type Props = ReduxProps & DispatchProps & TradingChartComponentProps;

export class TradingChartComponent extends React.PureComponent<Props> {
  public currentKlineSubscription: CurrentKlineSubscription = {};
  public tvWidget: IChartingLibraryWidget | null = null;

  private datafeed = dataFeedObject(this, this.props.markets);

  public componentWillReceiveProps(next: Props) {
    //hot fix
    if (
      this.props.currentMarket &&
      next.currentMarket &&
      this.props.currentMarket.id !== next.currentMarket.id
    ) {
      this.props.toggleChartRebuild();
      this.updateChart(next.currentMarket);
    }
    //end hotfix

    if (next.currentMarket && next.colorTheme && next.colorTheme !== this.props.colorTheme) {
      this.setChart(next.markets, next.currentMarket, next.colorTheme);
    }

    if (
      next.currentMarket &&
      (!this.props.currentMarket || next.currentMarket.id !== this.props.currentMarket.id)
    ) {
      if (this.props.currentMarket && this.props.currentMarket.id && this.tvWidget) {
        this.updateChart(next.currentMarket);
      } else {
        this.setChart(next.markets, next.currentMarket, next.colorTheme);
      }
    }

    if (next.kline && next.kline !== this.props.kline) {
      this.datafeed.onRealtimeCallback(next.kline);
    }

    if (next.chartRebuild !== this.props.chartRebuild) {
      this.handleRebuildChart();
    }
  }

  public componentDidMount() {
    const { colorTheme, currentMarket, markets } = this.props;

    if (currentMarket) {
      this.setChart(markets, currentMarket, colorTheme);
    }
  }

  public componentWillUnmount() {
    if (this.tvWidget) {
      try {
        this.tvWidget.remove();
      } catch (error) {
        window.console.log(`TradingChart unmount failed: ${error}`);
      }
    }
  }

  public render() {
    return (
      <React.Fragment>
        {!this.props.hideHeaderContent && (
          <div className='cr-table-header__content title-text'>
            {this.props.currentMarket ? this.props.currentMarket.name : ''}
            <HeaderToolbar />
          </div>
        )}

        <div id={widgetParams.containerId} className='pg-trading-chart' />
      </React.Fragment>
    );
  }

  private setChart = (markets: Market[], currentMarket: Market, colorTheme: string) => {
    const { kline, lang } = this.props;
    this.datafeed = dataFeedObject(this, markets);
    const currentTimeOffset = new Date().getTimezoneOffset();
    const clockPeriod = currentTimeOffset === stdTimezoneOffset(new Date()) ? 'STD' : 'DST';

    if (kline.period) {
      widgetParams.interval = String(periodStringToMinutes(kline.period));
    }

    let appWidgetOptions: Partial<ChartingLibraryWidgetOptions> = {};
    const isAppMode = document.getElementsByTagName('body')[0].classList.contains('app-mode');
    if (isAppMode) {
      appWidgetOptions = {
        disabled_features: [
          'left_toolbar',
          'header_symbol_search',
          'header_widget',
          'timeframes_toolbar',
          // 'header_widget',
          // 'timeframes_toolbar',
          'edit_buttons_in_legend',
          'context_menus',
          'control_bar',
          'border_around_the_chart',
        ],
      };

      if (kline.range) {
        appWidgetOptions.timeframe = '';
      }
    }

    const defaultWidgetOptions = {
      symbol: currentMarket.id,
      datafeed: this.datafeed,
      interval: widgetParams.interval,
      container_id: widgetParams.containerId,
      locale: this.languageIncluded(lang) ? (lang as LanguageCode) : ('en' as LanguageCode),
      timezone: getTradingChartTimezone(currentTimeOffset, clockPeriod),
    };

    this.tvWidget = new widget(
      merge({ ...defaultWidgetOptions, ...widgetOptions(colorTheme) }, appWidgetOptions),
    );

    let previousRange = { from: 0, to: 0 };
    if (kline.range.from !== 0 && kline.range.to !== 0) {
      previousRange = kline.range;
    }

    let previousResolution = '';
    if (kline.period) {
      previousResolution = kline.period;
    }

    this.tvWidget.onChartReady(() => {
      this.tvWidget!.activeChart().setSymbol(currentMarket.id, () => {
        print('Symbol set', currentMarket.id);
      });

      if (previousRange.from !== 0 && previousRange.to !== 0) {
        this.tvWidget!.activeChart().setVisibleRange(previousRange);
      }

      if (previousResolution) {
        let resolution = String(periodStringToMinutes(previousResolution));
        if (isAppMode) {
          resolution = minutesToResolution(resolution);
        }
        this.tvWidget!.activeChart().setResolution(resolution, () => {
          print('Resolution set', resolution);
        });
      }
    });
  };

  private updateChart = (currentMarket: Market) => {
    if (this.tvWidget) {
      this.tvWidget.onChartReady(() => {
        this.tvWidget!.activeChart().setSymbol(currentMarket.id, () => {
          print('Symbol set', currentMarket.id);
        });
      });
    }
  };

  private handleRebuildChart = () => {
    const { colorTheme, currentMarket, markets } = this.props;

    if (this.tvWidget && currentMarket) {
      try {
        this.tvWidget.remove();
      } catch (error) {
        window.console.log(`TradingChart unmount failed (Rebuild chart): ${error}`);
      }

      this.setChart(markets, currentMarket, colorTheme);
    }
  };

  private languageIncluded = (lang: string) => {
    return [
      'ar',
      'zh',
      'cs',
      'da_DK',
      'nl_NL',
      'en',
      'et_EE',
      'fr',
      'de',
      'el',
      'he_IL',
      'hu_HU',
      'id_ID',
      'it',
      'ja',
      'ko',
      'fa',
      'pl',
      'pt',
      'ro',
      'ru',
      'sk_SK',
      'es',
      'sv',
      'th',
      'tr',
      'vi',
    ].includes(lang);
  };
}

const reduxProps: MapStateToProps<ReduxProps, {}, RootState> = state => ({
  markets: selectMarkets(state),
  colorTheme: selectCurrentColorTheme(state),
  chartRebuild: selectChartRebuildState(state),
  currentMarket: selectCurrentMarket(state),
  tickers: selectMarketTickers(state),
  kline: selectKline(state),
  lang: selectCurrentLanguage(state),
});

const mapDispatchProps: MapDispatchToPropsFunction<DispatchProps, {}> = dispatch => ({
  klineUpdateTimeRange: payload => dispatch(klineUpdateTimeRange(payload)),
  subscribeKline: (marketId: string, periodString: string) =>
    dispatch(rangerSubscribeKlineMarket(marketId, periodString)),
  unSubscribeKline: (marketId: string, periodString: string) =>
    dispatch(rangerUnsubscribeKlineMarket(marketId, periodString)),
  klineUpdatePeriod: payload => dispatch(klineUpdatePeriod(payload)),
  toggleChartRebuild: () => dispatch(toggleChartRebuild()),
});

export const TradingChart = connect<ReduxProps, DispatchProps, {}, RootState>(
  reduxProps,
  mapDispatchProps,
)(TradingChartComponent);
