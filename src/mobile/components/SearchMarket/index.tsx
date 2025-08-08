import React from 'react';
import MiniSearchIcon from "assets/icons/MiniSearchIcon";
import { DebounceInput } from "react-debounce-input";
import { useTranslate } from 'hooks/useTranslate';
interface Props {
    setTextSearch: (searchValue: string)=> void;
}
const SearchMarket = ({setTextSearch}: Props) => {
    const translate = useTranslate();
    return (
        <div className='td-mobile-wallets__header__search-box__container'>
            <DebounceInput
                className='td-mobile-wallets__header__search-box__input'
                debounceTimeout={500}
                placeholder={translate('page.body.marketsTable.header.search')}
                onChange={e => setTextSearch(e.target.value)}
            />
            <MiniSearchIcon />
        </div>
    );
};

export default SearchMarket;
