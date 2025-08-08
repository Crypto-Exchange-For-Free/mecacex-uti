import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCompetitionItem, fetchRankingCompetition, selectItemCompetition, selectItemCompetitionLoading, selectRankingCompetition } from 'modules';
import { LoadingGif } from 'components';
import Leaderboard from 'plugins/Competition/components/Leaderboard/Leaderboard';
import readyToWinBanner from '../../../../assets/images/competition/detailReadyToWin.png';
import bannerTop from "../../../../assets/images/competition/bannerTop.png";
import statisticBG from "../../../../assets/images/competition/bgStatitstic.png";

import { DetailBanner } from 'plugins/Competition/components/DetailBanner/DetailBanner';
import { Participants } from 'plugins/Competition/components/Participants/Participants';
import { ReadyToWin } from 'plugins/Competition/components/ReadyToWin/ReadyToWin';
import { TopPrizes } from 'plugins/Competition/components/TopPrizes/TopPrizes';
import { Statistics } from 'plugins/Competition/containers/Statistics/Statistics';
import { getCompetitionStatus } from 'helpers/getComparetitionStatus';

 export const CompetitionDetailScreen = () => {
  const { id } = useParams() as { id: string };
  const dispatch = useDispatch();
  const competitionItem = useSelector(selectItemCompetition);

  const competitionItemLoading = useSelector(selectItemCompetitionLoading);

  useEffect(() => {
    dispatch(fetchCompetitionItem({ competition_id: Number(id) }));
    dispatch(fetchRankingCompetition({ competition_id: Number(id) }));
  }, [id]);

  const getTopAwards = (top: number) => {
    return competitionItem?.awards.find(item => item.rank === top);
  };

  const competitonStatus = getCompetitionStatus(competitionItem, new Date());
  const countdownDate = competitonStatus  == "upcoming" ? competitionItem.startDate : competitionItem.endDate;
  const bgImage = {
    detailBGImage: {
      backgroundImage: `url(${competitionItem?.bannerUrl})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      height: '500px',
    },
    readyToWinBGImage: {
      backgroundImage: `url(${readyToWinBanner})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    },
    topBGImage: {
      backgroundImage: `url(${bannerTop})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    },
    statisticBG: {
      backgroundImage: `url(${statisticBG})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    }
  };

  if (competitionItemLoading) {
    return <LoadingGif />;
  }
  return (
    <div className="desktop-competition-detail">
      <DetailBanner date={countdownDate} bannerUrl={competitionItem.bannerUrl} competitonStatus={competitonStatus} endDate={competitionItem.endDate} />
      <div className='desktop-competition-detail__container'>
      <Participants numberOfJoin={competitionItem.totalUsers} numberOfAward={competitionItem.totalAwards} currency={competitionItem.rewardCurrencyId} />
      <ReadyToWin updateTime={competitionItem.updatedAt} isUpdating={competitionItem.isUpdating === 1} style={bgImage.readyToWinBGImage} />
      <TopPrizes
        style={bgImage.topBGImage}
        getTopAwards={getTopAwards}
        competitionItem={competitionItem}
      />
      <Statistics id={id} competitionItem={competitionItem} style={bgImage.statisticBG} getTopAwards={getTopAwards}  />
      <Leaderboard id={id} getTopAwards={getTopAwards} rewardCurrencyId={competitionItem.rewardCurrencyId} type={competitionItem.type}/>
      </div>
     
    </div>
  );
};
