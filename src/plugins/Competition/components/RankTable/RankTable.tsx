import { selectMobileDeviceState } from "modules";
import { CompetitionAward } from "modules/plugins/competition/award";
import React from "react";
import { useSelector } from "react-redux";
interface RankTableProps {
  data: CompetitionAward[];
  currencyId: string;
}

export const RankTable = ({ data, currencyId }: RankTableProps) => {
  // Check if the number of awards is greater than 20, if so, split it into two arrays
  const isMobileDevice = useSelector(selectMobileDeviceState);
  const splitData = isMobileDevice || data.length <= 10
  ? [data]
  : [data.slice(0, 10), data.slice(10)];
  return (
    <div className="desktop-competition-detail_top__table-container">
      {splitData.map((tableData, index) => (
        <div key={index} className="desktop-competition-detail_top__table">
          <div className="desktop-competition-detail_top__table-header">
            <div className="desktop-competition-detail_top__table-header-item">
              <p>Rank</p>
            </div>
            <div className="desktop-competition-detail_top__table-header-item">
              <p>Reward</p>
            </div>
          </div>
          <div className="desktop-competition-detail_top__table-body">
            {tableData.map((item) => (
              <div key={item.rank} className="desktop-competition-detail_top__table-row">
                <div className="desktop-competition-detail_top__table-row-item">
                  <p>{item.rank}</p>
                </div>
                <div className="desktop-competition-detail_top__table-row-item">
                  <p>{Number(item.prize)} {currencyId.toUpperCase()}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
   
      ))}
    </div>
  );
};
