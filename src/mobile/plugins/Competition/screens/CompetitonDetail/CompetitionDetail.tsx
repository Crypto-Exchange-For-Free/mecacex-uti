import React, { useEffect } from 'react';
import { useParams } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCompetitionItem, fetchRankingCompetition, selectItemCompetition, selectItemCompetitionLoading } from 'modules';
import { LoadingGif } from 'components';
import readyToWinBanner from '../../../../../assets/images/competition/detailReadyToWin.png';
import bannerTop from "../../../../../assets/images/competition/bannerTop.png";
import statisticBG from "../../../../../assets/images/competition/bgStatitstic.png";
import { Participants } from '../../components/Participants/Participants';
import { Statistics } from '../../containers/Statistics/Statistics';
import { DetailBanner } from '../../components/DetailBanner/DetailBanner';
import Leaderboard from '../../components/Leaderboard/Leaderboard';
import { getCompetitionStatus } from 'helpers/getComparetitionStatus';
import { TopPrizes } from '../../components/TopPrizes/TopPrizes';

export const MobileCompetitionDetailScreen = () => {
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

  const bgImage = {
    detailBGImage: {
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
 const competitonStatus = getCompetitionStatus(competitionItem, new Date());
  const countdownDate = competitonStatus  == "upcoming" ? competitionItem.startDate : competitionItem.endDate;
  return (
    <div className="mobile-competition-detail">
      <DetailBanner bannerUrl={competitionItem.bannerUrl} date={countdownDate} competitonStatus={competitonStatus} endDate={competitionItem.endDate} />
      <Participants numberOfJoin={competitionItem.totalUsers} numberOfAward={competitionItem.totalAwards} currency={competitionItem.rewardCurrencyId} />
      <TopPrizes
        style={bgImage.topBGImage}
        getTopAwards={getTopAwards}
        competitionItem={competitionItem}
      />
      <Statistics id={id} competitionItem={competitionItem} getTopAwards={getTopAwards} />
      <Leaderboard id={id} getTopAwards={getTopAwards} />
    </div>
  );
};
