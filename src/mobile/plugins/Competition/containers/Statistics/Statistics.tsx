import { Button } from "antd";
import statisticCoin from "../../../../../assets/images/competition/statisticCoin.png";
import React, { useEffect } from 'react'
import appRouter from "routes/AppRoute";
import { CompetitionAward, CompetitionDetail, fetchRankingCompetition, selectRankingCompetition, selectUserLoggedIn } from "modules";
import { useDispatch, useSelector } from "react-redux";
import { formatNumber } from "helpers";
import { useTranslate } from "hooks/useTranslate";
export const Statistics = ({ competitionItem, id, getTopAwards }: { competitionItem: CompetitionDetail, id: string, getTopAwards: (top: number) => CompetitionAward | undefined }) => {
    const translate = useTranslate();
    const rankingCompetition = useSelector(selectRankingCompetition);
    const dispatch = useDispatch();
     const isLogin = useSelector(selectUserLoggedIn);
    useEffect(() => {
        dispatch(fetchRankingCompetition({ competition_id: Number(id) }));
    }, [id]);
    const handleredirectTo: (type: string) => void = (type: string) => {
        if (isLogin) {
            if (type === 'trade') {
                appRouter.redirectTo(`/trading/${competitionItem?.currencyId}`);
            } else {
                appRouter.redirectTo(`/wallets/${competitionItem?.currencyId}/deposit`);
            }
        }
        else {
            appRouter.redirectTo(`/login`);
        }
    }
    const renderTradeNowButton = () => {
        switch (competitionItem.type) {
            case 'trade':
                return <Button onClick={() => appRouter.redirectTo(`/trading/${competitionItem.marketIds.split(",")[0].toLowerCase()}`)}>{translate('page.new.competition.tradenow')}</Button>
            case 'deposit':
                return <Button onClick={() => handleredirectTo(competitionItem.type)}>{translate('page.homePage.banner.btn.deposit')}</Button>
        }
    }
    const renderVolume = () => {
        switch (competitionItem.type) {
            case 'trade':
                return <span>{translate('page.new.competition.tradingvolume')}</span>
            case 'deposit':
                return <span>{translate('page.new.competition.depositvolume')}</span>
        }
    }
    return (
        <div className='mobile-competition-detail__statistic'>
            <p className='mobile-competition-detail__statistic__title'>{translate('page.new.competition.mystatistic')}</p>
            <div className='mobile-competition-detail__statistic__content' >
                <div className='mobile-competition-detail__statistic__content__header'>
                    <div className='mobile-competition-detail__statistic__content__header__assets'>
                        <img src={statisticCoin} alt='statisticCoin' />
                        <div>
                            <span>{translate('page.new.competition.totalreward')} ({competitionItem?.rewardCurrencyId.toUpperCase()})</span>
                            <p>{formatNumber(getTopAwards(rankingCompetition?.rank)?.prize) || 0}</p>
                        </div>
                    </div>
                    {renderTradeNowButton()}
                </div>
                <div className='mobile-competition-detail__statistic__content__footer'>
                    <div className='mobile-competition-detail__statistic__content__footer__item' >
                        <p>
                            {renderVolume()} ({competitionItem?.currencyId?.toUpperCase() || 0})
                        </p>
                        <span>
                            {formatNumber(rankingCompetition?.volume, 6) || 0}
                        </span>
                    </div>
                    <div className='mobile-competition-detail__statistic__content__footer__item' >
                        <p>
                            {translate('page.new.competition.currentrank')}
                        </p>
                        <span>
                            {rankingCompetition?.rank || 0}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
};