import * as React from 'react';
import { useIntl } from 'react-intl';
import styled from 'styled-components';
import ReactPaginate from 'react-paginate';
import { MarketLineChart } from 'components/MarketLineChart';
import appMemo from 'helpers/appMemo';

type Column = {
    Header: React.ReactNode;
    accessor: string;
};
interface MarketTableProps {
    columns: Column[];
    data: Array<object & { id: string }>;
}
const TableStyles = styled.div`
    table {
        width: 100%;
        border-spacing: 0;
        th,
        td {
            margin: 0;
            cursor: pointer;
            font-size: 16px;
            color: #fff;
            text-align: justify;
            padding: 10px;
            transition: all 0.2s;
        }
        tr {
            border-top: 0.5px solid transparent;
        }
        th {
            font-weight: 400;
            font-size: 12px;
            line-height: 20px;
            color: rgba(162, 167, 185, 1);
            background-color: rgba(32, 34, 43, 1);
            border-color: #47422f;
        }
        th:not(:first-child) {
            text-align: center;
        }
        th:first-child {
            padding-left: 50px;
            border-radius: 8px 0 0 8px;
        }
        th:last-child {
            border-radius: 0 8px 8px 0;
        }
        tr td:not(:first-child) {
            text-align: center;
        }
        tr:hover td {
            background-color: var(--body-background-color-level-5);
            color: #fff;
        }
    }
`;

const MarketTableComponent: React.FC<MarketTableProps> = (props: MarketTableProps) => {
    const { data, columns } = props;

    const NUMBER_ITEM_DISPLAY = 15;
    const [paginationState, setPaginationState] = React.useState(0);

    const handlePageClick = (selectedItem: { selected: number }) => {
        setPaginationState(selectedItem.selected);
    };

    return (
        <React.Fragment>
            <TableStyles>
                <table className='market-table__table'>
                    <thead>
                        <tr>
                            {columns.map(column => {
                                return <th scope='col'>{column.Header}</th>;
                            })}
                        </tr>
                    </thead>
                    <tbody>
                        {data
                            .slice(
                                paginationState * NUMBER_ITEM_DISPLAY,
                                paginationState * NUMBER_ITEM_DISPLAY + NUMBER_ITEM_DISPLAY,
                            )
                            .map(item => {
                                return (
                                    <tr key={item.id}>
                                        {columns.map(column => {
                                            return (
                                                <td key={column.accessor}>
                                                    {item[column.accessor]}
                                                </td>
                                            );
                                        })}
                                    </tr>
                                );
                            })}
                    </tbody>
                </table>
            </TableStyles>
            <div className='w-100 d-flex flex-row justify-content-center'>
                <ReactPaginate
                    previousLabel={'<'}
                    nextLabel={'>'}
                    breakLabel={'...'}
                    breakClassName={'break-me'}
                    pageCount={data.length / NUMBER_ITEM_DISPLAY}
                    marginPagesDisplayed={2}
                    pageRangeDisplayed={5}
                    onPageChange={handlePageClick}
                    containerClassName={'td-pg-wallet__pagination'}
                    activeClassName={'active'}
                    forcePage={paginationState}
                />
            </div>
        </React.Fragment>
    );
};

const MarketTable = appMemo(MarketTableComponent);

export { MarketTable };
