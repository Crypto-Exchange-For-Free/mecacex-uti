import React, { useEffect } from "react";
import rankBGImage from "../../../../assets/images/competition/bgStatitstic.png";
import rank1 from "../../../../assets/images/competition/rank1.png";
import rank2 from "../../../../assets/images/competition/rank2.png";
import rank3 from "../../../../assets/images/competition/rank3.png";
import rankOther from "../../../../assets/images/competition/rankOther.png";
import { fetchRankingResultCompetition, selectRankingCompetitionResult } from "modules/plugins/competition/rankingResult";
import { useDispatch, useSelector } from "react-redux";
import { formatNumber } from "helpers";
import { CompetitionAward } from "modules";
import { EmptyData } from "components";
import { shortenString } from "helpers/shortenString";
import { useTranslate } from "hooks/useTranslate";

const Leaderboard = ({ id, getTopAwards, rewardCurrencyId, type }: { id: string, getTopAwards: (top: number) => CompetitionAward | undefined, rewardCurrencyId: string, type: string }) => {
  const rankingCompetitionResult = useSelector(selectRankingCompetitionResult);
  const dispatch = useDispatch();
  const translate  = useTranslate();
  useEffect(() => {
    dispatch(fetchRankingResultCompetition({ competition_id: Number(id) }));
  }, [id]);
  const renderTitle = () => {
    switch (type) {
      case 'trade':
        return translate('page.new.competition.trading.')
      case 'deposit':
        return translate('page.new.competition.deposit.')
    }
  }

  const rankImages = [rank1, rank2, rank3];
  if(!rankingCompetitionResult) return <EmptyData />
  return (
    <div className="leaderboard-container" style={{ backgroundImage: `url(${rankBGImage})`, padding: "20px" }}>
      <h2> {renderTitle()}</h2>
      <div className="leaderboard-table">
        <table>
          <thead>
            <tr>
              <th>Rank</th>
              <th>UID</th>
              <th>Volume</th>
              <th>Award</th>
            </tr>
          </thead>
          <tbody>
            {rankingCompetitionResult?.map((entry, index) => (
              <tr key={index}>
                <td>
                  {entry.rank <= 3 ? (
                    <img
                      src={rankImages[index]}
                      alt={`Rank ${entry.rank}`}
                      style={{ width: "38px", height: "30px" }}
                    />
                  ) : (
                    <div style={{ position: "relative", width: "30px", height: "30px" }}>
                      <img
                        src={rankOther}
                        alt={`Rank ${entry.rank}`}
                        style={{ width: "100%", height: "100%", borderRadius: "50%" }}
                      />
                      <span
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          fontSize: "14px",
                          fontWeight: "bold",
                          color: "#fff",
                        }}
                      >
                        {entry.rank}
                      </span>
                    </div>
                  )}
                </td>
                <td>{entry.uid}</td>
                <td>{formatNumber(entry.volume)}</td>
                <td>{formatNumber(getTopAwards(entry.rank)?.prize)} {rewardCurrencyId.toUpperCase()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
