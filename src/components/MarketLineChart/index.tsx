import { API } from 'api';
import appMemo from 'helpers/appMemo';
import useDeepEffect from 'hooks/useDeepEffect';
import { min, toNumber } from 'lodash';
import { klineFetch, selectKline } from 'modules';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { LineChart, Line } from 'recharts';

interface RenderChartProps {
    market: string;
    from: number;
    to: number;
}

function MarketLineChartComponent({ market, from, to }: RenderChartProps) {
    const [kline, setKline] = useState<Array<{ price: number }>>([]);

    async function fetchKline(marketId, from, to) {
        try {
            const endpoint = `/public/markets/${marketId}/k-line?period=120&time_from=${from}&time_to=${to}`;
            const data = (await API.get({ apiVersion: 'peatio' })(endpoint)).map(item => item[2]);
            const minNode = toNumber(min(data));
            const klineData = data.map(item => {
                return { price: item - minNode };
            });
            setKline(klineData);
        } catch {
            setKline([]);
        }
    }

    useDeepEffect(() => {
        fetchKline(market, from, to);
    }, [market, from, to]);

    if (!kline.length) {
        return <div style={{ width: 100 }}></div>;
    }

    return (
        <>
            <LineChart data={kline} width={100} height={33} style={{ width: '100%' }}>
                <Line
                    dataKey='price'
                    stroke={
                        kline[0].price >= kline[kline.length - 1].price
                            ? 'var(--system-red)'
                            : 'var(--bids)'
                    }
                    dot={false}
                    isAnimationActive={false}
                />
            </LineChart>
        </>
    );
}

export const MarketLineChart = appMemo(MarketLineChartComponent);
