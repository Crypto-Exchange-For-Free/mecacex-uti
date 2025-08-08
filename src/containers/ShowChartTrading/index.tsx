import classNames from 'classnames';
import { MarketDepthsComponent, TradingChart } from 'containers';
import { useTranslate } from 'hooks/useTranslate';
import React, { memo } from 'react';


const ShowChartTrading = () => {
    const translate = useTranslate();

    const MODES = ['Trading View', 'Depth'] as const;
    type TMode = typeof MODES[number];

    const oldMode = (localStorage.getItem('modeTrading') as TMode) || 'Trading View';
    const [currentMode, setCurrentMode] = React.useState<TMode>(oldMode);

    React.useEffect(() => {
        localStorage.setItem('modeTrading', currentMode);
    }, [currentMode]);
    const renderTrading = () => {
        switch (currentMode) {
            case 'Trading View':
                return <TradingChart hideHeaderContent />;

            case 'Depth':
                return <MarketDepthsComponent />;

            default:
                return null;
        }
    };

    const getModeClassName = (modeRender: TMode) => {
        return classNames('ml-4 td-pg-trading__trading-chart__header-item', {
            ['td-pg-trading__trading-chart__header-item--active']: modeRender === currentMode,
        });
    };

    function getModeTabTitle(mode: string) {
        switch (mode) {
            case 'Trading View':
                return translate('page.body.trade.tab.title.tradingViews');
            case 'Depth':
                return translate('page.body.trade.tab.title.depth');
            default:
                return null;
        }
    }

    return (
        <React.Fragment>
            <div className='td-pg-trading--bg td-pg-trading__item td-pg-trading--bg td-pg-trading__trading-chart'>
                <div className='td-pg-trading__trading-chart__header'>
                    {MODES.map(mode => (
                        <div
                            key={mode}
                            className={getModeClassName(mode)}
                            onClick={() => setCurrentMode(mode)}
                        >
                            {getModeTabTitle(mode)}
                        </div>
                    ))}
                </div>
                {renderTrading()}
            </div>
        </React.Fragment>
    );
};

export default memo(ShowChartTrading);
