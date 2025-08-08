import { Breadcrumb } from 'antd';
import { LoadingGif } from 'components';
import { useCoinListFetch } from 'hooks/useCoinListFetch';
import { useTranslate } from 'hooks/useTranslate';
import { selectCoinList, selectCurrencies } from 'modules';
import { COIN_LIST_PAGE_SIZE } from 'modules/plugins/coinList/constants';
import { useState } from 'react';
import ReactPaginate from 'react-paginate';
import { useSelector } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';
import React from 'react';
import { ChevronIcon, SearchIcon } from 'assets/icons';
import isEqual from 'lodash/isEqual';

export function CoinList() {
    const translate = useTranslate();
    const history = useHistory();
    const { coinList, loading, totalPageCount } = useSelector(selectCoinList, isEqual);
    // coinList.sort((a, b) => a.position - b.position);

    const NUMBER_ITEM_DISPLAY = 50;
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);

    // const isLoggedIn = useSelector(selectUserLoggedIn);
    const currencies = useSelector(selectCurrencies, isEqual);

    const breadCrumbs = [
        { title: translate("page.homepage.title"), url: "/"},
        { title: translate("page.coinList.title"), url: "/coin-list"},
    ];

    useCoinListFetch(search, page + 1, COIN_LIST_PAGE_SIZE);

    return (
        <div className="coin-list-screen">
            <Breadcrumb>
                {breadCrumbs.map((item, index) => (
                    <Breadcrumb.Item key={item.title}>
                        <span
                            onClick={() => index < breadCrumbs.length - 1 && history.push({ pathname: item.url })}
                            style={{ cursor: "pointer" }}
                        >{item.title}</span>
                    </Breadcrumb.Item>
                ))}
            </Breadcrumb>
            <div className="coin-list-screen__title">{translate('page.coinList.introduction.title')}</div>
            <div className="coin-list-screen__subtitle">{translate('page.coinList.introduction.subtitle1')}</div>
            {/* { !isLoggedIn && (
                <>
                    <div className="coin-list-screen__subtitle">{translate("page.coinList.introduction.subtitle2")}</div>
                    <Link to="/register" style={{ textDecoration: "none" }}>
                        <div className="coin-list-screen__register">
                            <div className="coin-list-screen__register__text">
                                {translate('page.body.landing.header.button3')}
                            </div>
                        </div>
                    </Link>
                </>
            )} */}

            <div className="coin-list-screen__list">
                <div className="coin-list-screen__list__title">
                    <div className="coin-list-screen__list__title__text">{translate("page.coinList.table.header.title")}</div>
                    <div className="coin-list-screen__list__title__search">
                        <div className="coin-list-screen__list__title__search__icon">
                            <SearchIcon />
                        </div>
                        <input
                            type="text"
                            className="coin-list-screen__list__title__search__text-field"
                            value={search}
                            onChange={((e) => setSearch(e.target.value))}
                            placeholder={translate("page.coinList.table.header.search.placeholder")}
                        />
                    </div>
                </div>
                <div className="coin-list-screen__list__table">
                    {loading ? <LoadingGif /> : coinList.map((coin) => {
                        const currentCurrency = currencies.find((currency) => currency.id === coin.currencyId)
                        return (
                            <Link to={`/coin-list/detail/${coin.currencyId}`} key={coin.currencyId} className="coin-list-screen__list__table__item">
                                <div className="coin-list-screen__list__table__item__index">{coin.position}</div>
                                <img src={currentCurrency?.icon_url} alt="" className="coin-list-screen__list__table__item__icon" />
                                <div className="coin-list-screen__list__table__item__name">{currentCurrency?.name}</div>
                                <div className="coin-list-screen__list__table__item__currency-id">{coin.currencyId.toUpperCase()}</div>
                                <ChevronIcon className="coin-list-screen__list__table__item__arrow" />
                            </Link>
                        )
                    })}
                    {coinList.length % 2 == 1 && <div className='coin-list-screen__list__table__item' style={{ backgroundColor: "transparent" }}></div>}
                </div>
                <div className="coin-list-screen__list__paginate">
                    <ReactPaginate
                        previousLabel={'<'}
                        nextLabel={'>'}
                        breakLabel={'...'}
                        breakClassName={'break-me'}
                        pageCount={totalPageCount}
                        marginPagesDisplayed={2}
                        pageRangeDisplayed={5}
                        onPageChange={(pageNumber) => setPage(pageNumber.selected)}
                        containerClassName={'pagination'}
                        activeClassName={'active'}
                        forcePage={page}
                    />
                </div>
            </div>
        </div>
    )
}