import React, { useEffect } from "react";
import rank1 from "../../../../../assets/images/competition/mobileRank1.svg";
import rank2 from "../../../../../assets/images/competition/mobileRank2.svg";
import rank3 from "../../../../../assets/images/competition/mobileRank3.svg";
import { fetchRankingResultCompetition, selectRankingCompetitionResult } from "modules/plugins/competition/rankingResult";
import { useDispatch, useSelector } from "react-redux";
import { formatNumber } from "helpers";
import { CompetitionAward } from "modules";
import { shortenString } from "helpers/shortenString";
import { useTranslate } from "hooks/useTranslate";
import { EmptyData } from "components";

const Leaderboard = ({ id, getTopAwards }: { id: string, getTopAwards: (top: number) => CompetitionAward | undefined }) => {
  const rankingCompetitionResult = useSelector(selectRankingCompetitionResult);
  const dispatch = useDispatch();
  const translate = useTranslate();
  useEffect(() => {
    dispatch(fetchRankingResultCompetition({ competition_id: Number(id) }));
  }, [id]);

  const rankImages = [rank1, rank2, rank3];
 if(!rankingCompetitionResult) return <EmptyData />
  return (
    <div className="mobile-leaderboard-container" >
      <h5>{translate('page.new.competition.volranking')}</h5>
      <div className="mobile-leaderboard-table">
        <table>
          <thead>
            <tr>
              <th>{translate('page.new.competition.rank')}</th>
              <th>UID</th>
              <th>{translate('page.new.competition.volume')}</th>
              <th>{translate('page.new.competition.award')}</th>
            </tr>
          </thead>
          <tbody>
            {rankingCompetitionResult.map((entry, index) => (
              <tr key={index}>
                <td>
                  {entry.rank <= 3 ? (
                    <img
                      src={rankImages[index]}
                      alt={`Rank ${entry.rank}`}
                      style={{ width: "30px", height: "30px" }}
                    />
                  ) : (
                    <div style={{ position: "relative", width: "30px", height: "30px" }}>
                      <span
                        style={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          fontSize: "14px",
                          color: "#fff",
                        }}
                      >
                        {entry.rank}
                      </span>
                    </div>
                  )}
                </td>
                <td>{shortenString(entry.uid, 3, 3)}</td>
                <td>{formatNumber(entry.volume, 6)}</td>
                <td>{formatNumber(getTopAwards(entry.rank)?.prize)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leaderboard;
