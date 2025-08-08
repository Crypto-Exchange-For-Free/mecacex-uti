import * as React from 'react';
import { usePagination, useTable } from 'react-table';
import ReactPaginate from 'react-paginate';
import { EmptyData } from 'components/EmptyData';
import { LoadingGif } from 'components/LoadingGif';
import _isNumber from 'lodash/isNumber';
import { formatNumber } from 'helpers/formatNumber';
import { ReactNode } from 'react';

export type Column = {
  Header: string;
  accessor: string;
};
interface ReactTableProps {
  columns: Column[];
  data: ReactNode[];
  isLoading?: boolean;
  limit?: number;
  hasPagination?: boolean;
  animation?: boolean;
  hightlight?: boolean;
  onPageChange?: (pageIndex: number) => void;
}

export const ReactTable: React.FC<ReactTableProps> = (props: ReactTableProps) => {
  const { columns, data, isLoading, limit = 20, hasPagination = true, animation = false, hightlight = false, onPageChange } = props;
  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    prepareRow,
    page,
    gotoPage,
    state: { pageIndex },
  } = useTable(
    {
      columns,
      data,
      initialState: { pageIndex: 0, pageSize: limit },
      autoResetPage: false,
    },
    usePagination,
  );
  const handlePageClick = (selectedItem: { selected: number }) => {
    if (onPageChange) {
      onPageChange(selectedItem.selected);
      }
    gotoPage(selectedItem.selected);
   
  };
  // render the UI for your table

  const renderBodyTable = () => {
    if (isLoading) {
      return (
        <td colSpan={1000}>
          <LoadingGif />
        </td>
      );
    }
    return [...page].length === 0 ? (
      <td colSpan={1000}>
        <EmptyData />
      </td>
    ) : (
      <tbody {...getTableBodyProps()}>
        {page.map((row, rowIndex) => {
          prepareRow(row);

          return (
            <tr
              {...row.getRowProps()}
              className={`${animation ? `hidden slide-down` : ''} ${hightlight ? 'highlight' : ''}`}
              style={{ animationDelay: `${rowIndex * 0.1}s` }}
            >
              {row.cells.map(cell => {
                const element = _isNumber(cell.render('Cell'))
                  ? formatNumber(cell.render('Cell'))
                  : cell.render('Cell');
                return <td {...cell.getCellProps()}>{element}</td>;
              })}
            </tr>
          );
        })}
      </tbody>
    );
  };

  return (
    <div className='td-pg-wallet'>
      <table {...getTableProps()} style={{ position: 'relative' }}>
        <thead>
          {headerGroups.map(headerGroup => (
            <tr {...headerGroup.getHeaderGroupProps()}>
              {headerGroup.headers.map(column => (
                <th {...column.getHeaderProps()}>
                  <span style={{ fontWeight: 'normal' }}>{column.render('Header')}</span>
                </th>
              ))}
            </tr>
          ))}
        </thead>
        {renderBodyTable()}
      </table>
      {data.length > 0 && hasPagination && (
        <ReactPaginate
          previousLabel={'<'}
          nextLabel={'>'}
          breakLabel={'...'}
          breakClassName={'break-me'}
          pageCount={data.length / limit}
          marginPagesDisplayed={2}
          pageRangeDisplayed={5}
          onPageChange={handlePageClick}
          containerClassName={'td-pg-wallet__pagination'}
          activeClassName={'active'}
          forcePage={pageIndex}
        />
      )}
    </div>
  );
};
