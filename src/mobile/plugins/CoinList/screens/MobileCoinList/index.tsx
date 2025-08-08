import { Breadcrumb } from 'antd';
import { LoadingGif } from 'components';
import { useCoinListFetch } from 'hooks/useCoinListFetch';
import { useTranslate } from 'hooks/useTranslate';
import { selectCoinList, selectCurrencies } from 'modules';
import { MOBILE_COIN_LIST_PAGE_SIZE } from 'modules/plugins/coinList/constants';
import { useState } from 'react';
import ReactPaginate from 'react-paginate';
import { useSelector } from 'react-redux';
import { Link, useHistory } from 'react-router-dom';
import React from 'react';
import { ChevronIcon, SearchIcon } from 'assets/icons';

export function MobileCoinList() {
    const translate = useTranslate();
    const history = useHistory();
    const { coinList, loading, totalPageCount } = useSelector(selectCoinList);
    coinList.sort((a, b) => a.position - b.position);

    const NUMBER_ITEM_DISPLAY = 50;
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(0);

    // const isLoggedIn = useSelector(selectUserLoggedIn);
    const currencies = useSelector(selectCurrencies);

    const breadCrumbs = [
        { title: translate("page.homepage.title"), url: "/"},
        { title: translate("page.coinList.title"), url: "/coin-list"},
    ];

    useCoinListFetch(search, page + 1, MOBILE_COIN_LIST_PAGE_SIZE);

    return (
        <div className="mobile-coin-list-screen">
            <Breadcrumb className='mobile-coin-list-screen__breadcrumb'>
                {breadCrumbs.map((item, index) => (
                    <Breadcrumb.Item key={item.title}>
                        <span
                            onClick={() => index < breadCrumbs.length - 1 && history.push({ pathname: item.url })}
                            style={{ cursor: "pointer" }}
                        >{item.title}</span>
                    </Breadcrumb.Item>
                ))}
            </Breadcrumb>
            <div className="mobile-coin-list-screen__title">{translate('page.coinList.introduction.title')}</div>
            <div className="mobile-coin-list-screen__subtitle">{translate('page.coinList.introduction.subtitle1')}</div>
            {/* { !isLoggedIn && (
                <>
                    <div className="mobile-coin-list-screen__subtitle">{translate("page.coinList.introduction.subtitle2")}</div>
                    <Link to="/register" style={{ textDecoration: "none" }}>
                        <div className="mobile-coin-list-screen__register">
                            <div className="mobile-coin-list-screen__register__text">
                                {translate('page.body.landing.header.button3')}
                            </div>
                        </div>
                    </Link>
                </>
            )} */}

            <div className="mobile-coin-list-screen__list">
                <div className="mobile-coin-list-screen__list__title">
                    <div className="mobile-coin-list-screen__list__title__text">{translate("page.coinList.table.header.title")}</div>
                    <div className="mobile-coin-list-screen__list__title__search">
                        <div className="mobile-coin-list-screen__list__title__search__icon">
                            <SearchIcon />
                        </div>
                        <input
                            type="text"
                            className="mobile-coin-list-screen__list__title__search__text-field"
                            value={search}
                            onChange={((e) => setSearch(e.target.value))}
                            placeholder={translate("page.coinList.table.header.search.placeholder")}
                        />
                    </div>
                </div>
                <div className="mobile-coin-list-screen__list__table">
                    {loading ? <LoadingGif /> : coinList.map((coin) => {
                        const currentCurrency = currencies.find((currency) => currency.id === coin.currencyId)
                        return (
                            <Link to={`/coin-list/detail/${coin.currencyId}`} key={coin.currencyId} className="mobile-coin-list-screen__list__table__item">
                                <div className="mobile-coin-list-screen__list__table__item__index">{coin.position}</div>
                                <img src={currentCurrency?.icon_url} alt="" className="mobile-coin-list-screen__list__table__item__icon" />
                                <div className="mobile-coin-list-screen__list__table__item__name">{currentCurrency?.name}</div>
                                <div className="mobile-coin-list-screen__list__table__item__currency-id">{coin.currencyId.toUpperCase()}</div>
                                <ChevronIcon className='mobile-coin-list-screen__list__table__item__arrow' />
                            </Link>
                        )
                    })}
                    {coinList.length % 2 == 1 && <div className='mobile-coin-list-screen__list__table__item' style={{ backgroundColor: "transparent" }}></div>}
                </div>
                <div className="mobile-coin-list-screen__list__paginate">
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