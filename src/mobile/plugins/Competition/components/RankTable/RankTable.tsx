import { useTranslate } from "hooks/useTranslate";
import { CompetitionAward } from "modules/plugins/competition/award";
import React from "react";

interface RankTableProps {
  data: CompetitionAward[];
  currencyId: string;
}
export const RankTable = ({ data, currencyId }: RankTableProps) => {
const translate = useTranslate();
  return (
    <div className="desktop-competition-detail_top__table-container">
        <div className="desktop-competition-detail_top__table">
          <table>
            <thead>
              <tr>
                <th>{translate('page.new.competition.rank')}</th>
                <th>{translate( 'page.new.competition.reward')}</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item) => (
                <tr key={item.rank}>
                  <td>{item.rank}</td>
                  <td>{Number(item.prize)} {currencyId.toUpperCase()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
    </div>
  );
};