import classNames from 'classnames';
import AppSelect from 'components/AppSelect/AppSelect';
import { useTranslate } from 'hooks/useTranslate';
import { selectMarkets } from 'modules';
import * as moment from 'moment-timezone';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

interface Props {
    onFilter: (data: any) => void;
    onRestFilter: () => void;
    data: any[];
    tab?: string;
}

export const FilterElement: React.FC<Props> = props => {
    const translate = useTranslate();
    const initialStateForm = {
        date_from: '',
        date_to: '',
        market: 'all',
        side: 'all',
        type: 'all',
    };
    type KeyForm = keyof typeof initialStateForm;
    const [valueForm, setValueForm] = useState(initialStateForm);
    const marketsData = useSelector(selectMarkets);
    const onChangeValueForm = (value: string, name: KeyForm) => {
        setValueForm(valueForm => ({
            ...valueForm,
            [name]: value,
        }));
    };

    const [quickDateActive, setQuickDateActive] = useState(3);
    const [isActiveReset, setIsActiveReset] = useState(false);
    const filterQuickDate = [
        {
            label: translate('page.orderOpen.filter.quickDate.30'),
            from: moment(new Date(new Date().setDate(new Date().getDate() - 30))).format(
                'YYYY-MM-DD',
            ),
        },
        {
            label: translate('page.orderOpen.filter.quickDate.90'),
            from: moment(new Date(new Date().setDate(new Date().getDate() - 90))).format(
                'YYYY-MM-DD',
            ),
        },
        {
            label: translate('page.orderOpen.filter.quickDate.180'),
            from: moment(new Date(new Date().setDate(new Date().getDate() - 180))).format(
                'YYYY-MM-DD',
            ),
        },
        {
            label: translate('page.orderOpen.filter.quickDate.all'),
            from: '',
        },
    ];

    const onSearch = () => {
        const { date_from, date_to, market, side, type } = valueForm;

        let dataFilter = props.data;
        // // filter by base_unit vs quote_unit
        if (market === 'all') {
            // no filter
        } else {
            dataFilter = dataFilter.filter((e: any) => e.market === market);
        }
        // // filter by side
        if (side !== 'all') {
            dataFilter = dataFilter.filter((e: any) => {
                const textSide = e.side || e.taker_type;
                return textSide === side;
            });
        }
        if (type !== 'all') {
            dataFilter = dataFilter.filter((e: any) => {
                return e.ord_type === type;
            });
        }
        // filter by time from
        if (valueForm.date_from !== '') {
            dataFilter = dataFilter.filter(
                e =>
                    moment(e.created_at, 'YYYYMMDD').valueOf() >=
                    moment(date_from, 'YYYYMMDD').valueOf(),
            );
        }
        // filter by time to
        if (valueForm.date_to !== '') {
            dataFilter = dataFilter.filter(
                e =>
                    moment(e.created_at, 'YYYYMMDD').valueOf() <=
                    moment(date_to, 'YYYYMMDD').valueOf(),
            );
        }
        props.onFilter(dataFilter);
    };

    const onRestForm = () => {
        setValueForm({ ...initialStateForm });
        setQuickDateActive(3);
        props.onRestFilter();
    };

    const renderInputDate = (name: KeyForm) => {
        return (
            <input
                type='date'
                value={valueForm[name]}
                onChange={e => {
                    onChangeValueForm(e.target.value, name);
                }}
            />
        );
    };

    const renderSelection = () => {
        return (
            <React.Fragment>
                <div className='filter-select__coin'>coin</div>
                <AppSelect
                    className='select-form-control'
                    showSearch
                    onChange={value => onChangeValueForm(value as string, 'market')}
                    placeholder={translate('page.orderOpen.filter.pair')}
                    options={[
                        { value: 'all', label: 'All' },
                        ...marketsData.map(item => {
                            return {
                                value: item.id,
                                label: item.name,
                            };
                        }),
                    ]}
                />
            </React.Fragment>
        );
    };
    useEffect(() => {
        onSearch();
        const { date_from, date_to, market, side } = valueForm;
        setIsActiveReset(
            !(date_from === '' && date_to === '' && market === 'all' && side === 'all'),
        );
    }, [valueForm]);
    const isShowFilterDate = props.tab !== 'open';
    const resetButtonStyle = isActiveReset
        ? { backgroundColor: '#333545', color: 'var(--main-color)' }
        : {};
    const resetButtonClass = classNames('history-screen__filter__search__btn', {
        'active-reset': isActiveReset,
    });
    return (
        <div className='history-screen__filter'>
            <form className='d-flex flex-wrap align-items-center'>
                {props.tab != 'trades' && (
                    <div className='history-screen__filter__select__choose'>
                        <AppSelect
                            id='inputOrderType'
                            className='select-form-control'
                            placeholder={translate('page.orderOpen.filter.type')}
                            onChange={value => onChangeValueForm(value as string, 'type')}
                            options={[
                                { value: 'all', label: 'All' },
                                { value: 'limit', label: 'Limit' },
                                { value: 'market', label: 'Market' },
                            ]}
                        />
                    </div>
                )}
                <div className='history-screen__filter__select d-flex align-items-center'>
                    {/* <div className="history-screen__filter__select__desc">{translate('page.orderOpen.filter.pair')}</div> */}
                    <div className='mr-3 history-screen__filter__select__choose'>
                        {renderSelection()}
                    </div>
                </div>
                <div className='history-screen__filter__select history-screen__filter__select--type d-flex align-items-center'>
                    {/* <div className="history-screen__filter__select__desc">{translate('page.orderOpen.filter.type')}</div> */}
                    <div className='history-screen__filter__select__choose'>
                        <AppSelect
                            showSearch
                            id='inputOrderType'
                            className='select-form-control'
                            placeholder={translate('page.orderOpen.filter.side')}
                            onChange={value => onChangeValueForm(value as string, 'side')}
                            options={[
                                { value: 'all', label: 'All' },
                                { value: 'buy', label: 'Buy' },
                                { value: 'sell', label: 'Sell' },
                            ]}
                        />
                    </div>
                </div>
                <div style={{ flexBasis: '100%', height: 16 }}></div>
                {isShowFilterDate && (
                    <>
                        {filterQuickDate.map((item, index) => (
                            <div
                                className={`history-screen__filter__quick-date${
                                    quickDateActive === index ? '--active' : ''
                                }`}
                                onClick={() => {
                                    onChangeValueForm(item.from, 'date_from');
                                    onChangeValueForm(
                                        item.from.length === 0
                                            ? ''
                                            : moment(new Date()).format('YYYY-MM-DD'),
                                        'date_to',
                                    );
                                    setQuickDateActive(index);
                                }}
                            >
                                {item.label}
                            </div>
                        ))}
                        <div className='history-screen__filter__date d-flex align-items-center'>
                            {/* <div className="history-screen__filter__date__desc">{translate('page.orderOpen.filter.date')}</div> */}
                            <div className='history-screen__filter__date__wrapper'>
                                {renderInputDate('date_from')}
                                {translate('page.orderOpen.filter.date.to')}
                                {renderInputDate('date_to')}
                            </div>
                        </div>
                    </>
                )}

                {isShowFilterDate && (
                    <div className='history-screen__filter__search d-flex'>
                        <button
                            className={resetButtonClass}
                            type='reset'
                            value='Reset'
                            onClick={onRestForm}
                        >
                            {translate('page.orderOpen.filter.reset.button')}
                        </button>
                    </div>
                )}
            </form>
        </div>
    );
};
