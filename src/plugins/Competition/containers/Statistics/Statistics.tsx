import { Button } from "antd";
import statisticCoin from "../../../../assets/images/competition/statisticCoin.png";
import React, { useEffect } from 'react'
import appRouter from "routes/AppRoute";
import { CompetitionAward, CompetitionDetail, fetchRankingCompetition, selectRankingCompetition, selectUserLoggedIn } from "modules";
import { useDispatch, useSelector } from "react-redux";
import { formatNumber } from "helpers";
import { useTranslate } from "hooks/useTranslate";
export const Statistics = ({ style, competitionItem, id, getTopAwards }: { style: React.CSSProperties, competitionItem: CompetitionDetail, id: string, getTopAwards: (top: number) => CompetitionAward | undefined }) => {
    const translate = useTranslate();
    const isLogin = useSelector(selectUserLoggedIn);
    const rankingCompetition = useSelector(selectRankingCompetition);
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchRankingCompetition({ competition_id: Number(id) }));
    }, [id]);
    const handleredirectTo: (type: string) => void = (type: string) => {
        if (isLogin) {
            if (type === 'trade') {
                appRouter.redirectTo(`trading/${competitionItem?.currencyId}`);
            } else {
                appRouter.redirectTo(`/wallets/deposit/coin/${competitionItem?.currencyId}`);
            }
        }
        else {
            appRouter.redirectTo(`/login`);
        }
    }
    const renderTradeNowButton = () => {
        switch (competitionItem.type) {
            case 'trade': {
                const marketId = competitionItem.marketIds.split(",")[0].toUpperCase();
                return <Button onClick={() => appRouter.redirectTo(`/market/${marketId}`)}>{translate('page.new.competition.tradenow')} {marketId}</Button>
            }

            case 'deposit':
                return <Button onClick={() => handleredirectTo(competitionItem.type)}>{translate('page.homePage.banner.btn.deposit')} {competitionItem.currencyId.toUpperCase()}</Button>
        }
    }
    const renderChallenge = () => {
        switch (competitionItem?.type) {
            case 'trade':
                return <p className='desktop-competition-detail__statistic__content__body__challenge__volume__title'>{translate('page.new.competition.challenge')}</p>
            case 'deposit':
                return <p className='desktop-competition-detail__statistic__content__body__challenge__volume__title'>{translate('page.new.competition.dailydepositchallenge')}</p>
        }
    }
    const renderVolume = () => {
        switch (competitionItem?.type) {
            case 'trade':
                return <span>{translate('page.new.competition.tradingvolume')}</span>
            case 'deposit':
                return <span>{translate('page.new.competition.depositvolume')}</span>
        }
    }
    const renderMarketList = () => {
        if (competitionItem.type !== 'trade') return null;
        return <div className='desktop-competition-detail__statistic__content__footer__market-list'>
            <p className='desktop-competition-detail__statistic__content__footer__market-list__title'>{translate('page.body.wallet.goToTrade')}:</p>
            <div className='desktop-competition-detail__statistic__content__footer__market-list__item-container'>
                {competitionItem.marketIds.split(",").map((marketId) => {
                    return <div onClick={() => appRouter.redirectTo(`/market/${marketId}`)} className='desktop-competition-detail__statistic__content__footer__market-list__item'>
                        <p>{marketId}</p>
                    </div>
                })}
            </div>

        </div>
    }

    return (
        <div className='desktop-competition-detail__statistic'>
            <p className='desktop-competition-detail__statistic__title'>{translate('page.new.competition.mystatistic')}</p>
            <div className='desktop-competition-detail__statistic__content' style={style}>
                <div className='desktop-competition-detail__statistic__content__header'>
                    <div className='desktop-competition-detail__statistic__content__header__assets'>
                        <img src={statisticCoin} alt='statisticCoin' />
                        <div>
                            <span>{translate('page.new.competition.totalreward')} ({competitionItem?.rewardCurrencyId.toUpperCase() || ""})</span>
                            <p>{formatNumber(getTopAwards(rankingCompetition?.rank)?.prize) || 0}</p>
                        </div>
                    </div>
                </div>
                <div className='desktop-competition-detail__statistic__content__body'>
                    <div className='desktop-competition-detail__statistic__content__body__challenge'>
                        <div className='desktop-competition-detail__statistic__content__body__challenge__volume' >
                            {renderChallenge()}
                            <div className='desktop-competition-detail__statistic__content__body__challenge__volume__content'>
                                <div>
                                    {renderVolume()}
                                    <p>{formatNumber(rankingCompetition?.volume) || 0}</p>
                                </div>
                                {rankingCompetition?.rank && <div>
                                    <span>Top</span>
                                    <p>{rankingCompetition.rank}</p>
                                </div>}
                            </div>
                        </div>
                    </div>
                </div>
                <div className='desktop-competition-detail__statistic__content__footer'>
                    <div className='desktop-competition-detail__statistic__content__footer__market-list'>
                        {renderMarketList()}
                    </div>
                    {renderTradeNowButton()}
                </div>
            </div>
        </div>
    )
};