import * as React from 'react';
import { TableStyle } from './styles';
import { EmptyData } from 'components';
import ReactPaginate from 'react-paginate';

type CellData = string | number | React.ReactNode | undefined;

interface TableOrderProps {
    headersKeys: string[];
    data: CellData[][];
}

interface TableOrderHasPaginationProps extends TableOrderProps {
    hasPagination: boolean;
    limit?: number;
    onChangePage?: (pageIndex: number) => void;
    currentPage: number;
}

type TableProps = TableOrderProps | TableOrderHasPaginationProps;

const isTableHasPaginationProps = (props: TableProps): props is TableOrderHasPaginationProps => {
    return 'hasPagination' in props && props.hasPagination === true;
};
export const TableOrder: React.FC<TableProps> = props => {
    const { headersKeys, data } = props;

    const renderRowCells = (row: CellData[]) => {
        return row && row.length ? row.map((c, index: number) => <td key={index}>{c}</td>) : [];
    };

    const renderBody = (rows: CellData[][]) => {
        const rowElements = rows.map((r, i) => {
            return <tr key={i}>{renderRowCells(r)}</tr>;
        });

        return <tbody>{rowElements}</tbody>;
    };

    const renderPagination = () => {
        if (!data.length || !isTableHasPaginationProps(props)) return null;
        const { limit = 20, currentPage, onChangePage } = props;

        const handlePageChange = ({ selected }: { selected: number }) => {
            if (onChangePage) onChangePage(selected);
        };
        return (
            <ReactPaginate
                previousLabel={'<'}
                nextLabel={'>'}
                breakLabel={'...'}
                breakClassName={'break-me'}
                pageCount={data.length / limit}
                marginPagesDisplayed={2}
                pageRangeDisplayed={5}
                onPageChange={handlePageChange}
                containerClassName={'td-pg-wallet__pagination'}
                activeClassName={'active'}
                forcePage={currentPage}
            />
        );
    };

    return (
        <div>
            <TableStyle className='table table-fixed'>
                <thead>
                    <tr>
                        {headersKeys.map((headerKey, i) => (
                            <th key={i}>{headerKey}</th>
                        ))}
                    </tr>
                </thead>
                {data.length ? renderBody(data) : null}
            </TableStyle>
            {data.length ? null : <EmptyData />}
            {renderPagination()}
        </div>
    );
};
