import { CurrencyIcon } from 'components/CurrencyIcon';
import { useCurrenciesFetch } from 'hooks';
import { useCoinListFetch } from 'hooks/useCoinListFetch';
import { useOnClickOutside } from 'hooks/useOnClickOutside';
import { useTranslate } from 'hooks/useTranslate';
import { selectCoinList, selectCurrencies } from 'modules';
import React, { useCallback, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import searchIcon from './assets/search.svg';

const PAGE_SIZE = 8;

interface HeaderCoinSearchProps {
    searchItemCap?: number
}

export function HeaderCoinSearch({ searchItemCap = PAGE_SIZE }: HeaderCoinSearchProps) {
	const translate = useTranslate();

	const { coinList } = useSelector(selectCoinList);
    const currencies = useSelector(selectCurrencies);

	const [showList, setShowList] = React.useState<boolean>(false);
	const [search, setSearch] = useState<string>('');
	const ref = useRef(null);

	useCoinListFetch(search, 1, searchItemCap);
	useOnClickOutside(ref, () => setShowList(false));
	useCurrenciesFetch();

    const listContent = coinList.map((coin) => {
        const currency = currencies.find((currency) => currency.id === coin.currencyId);
        return {
            ...coin,
            currencyName: currency?.name
        }
    })

	function handleItemClick(currencyId: string) {
		setShowList(false);
		setSearch('');
	}

    const renderSearchList = useCallback(() => {
        if (listContent.length === 0) return <div className="header-coin-search__list__not-found">{translate('page.header.search.notFound')}</div>
        return listContent.map((coin) => (
            <Link
                key={coin.id}
                to={`/coin-list/detail/${coin.currencyId}`}
                className="header-coin-search__list__item"
                onClick={() => handleItemClick(coin.currencyId)}
            >
                <CurrencyIcon currency_id={coin.currencyId} className="header-coin-search__list__item__icon" />
                <div className="header-coin-search__list__item__id">{coin.currencyId.toUpperCase()}</div>
                <div className="header-coin-search__list__item__name">{coin.currencyName}</div>
            </Link>
        ));
    }, [search, listContent]);

    return (
        <div className="header-coin-search" ref={ref}>
            <div className="header-coin-search__container">
                <img src={searchIcon} alt="search" className="header-coin-search__icon" />
                <input
                    type="text"
                    className="header-coin-search__input"
                    onChange={(e) => setSearch(e.target.value)}
                    onFocus={() => setShowList(true)}
                    placeholder={translate("page.header.search.placeholder")}
                    value={search}
                />
            </div>
            <div className="header-coin-search__list" style={(showList) ? { maxHeight: 318, padding: 8 } : { maxHeight: 0, padding: "0 8px" }}>
            {/* <div className="header-coin-search__list"> */}
                {renderSearchList()}
            </div>
        </div>
    )
}
