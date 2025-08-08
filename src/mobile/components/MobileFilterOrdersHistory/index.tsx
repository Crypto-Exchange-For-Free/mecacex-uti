import * as moment from 'moment-timezone';
import React, { useEffect, useState } from 'react';
import { useTranslate } from 'hooks/useTranslate';

interface Props {
	onFilter: (data: any) => void;
	onRestFilter: () => void;
	data: any[];
	handleCloseFilter: () => void;
	tab?: string;  // The current active tab
}

export const MobileFilterOrdersHistory: React.FC<Props> = props => {
	const translate = useTranslate();

	const initialStateForm = {
		date_from: '',
		date_to: '',
		market: 'all',
		side: 'all',
	};

	type KeyForm = keyof typeof initialStateForm;
	const [valueForm, setValueForm] = useState(initialStateForm);

	const [quickDateActive, setQuickDateActive] = useState(-1);
	const [typeActive, setTypeActive] = useState(0);
	const [isActiveReset, setIsActiveReset] = useState(false);
	const [isActiveConfirm, setIsActiveConfirm] = useState(false);

	const [previousTab, setPreviousTab] = useState(props.tab);  // Track the previous tab

	useEffect(() => {
		if (props.tab !== previousTab) {
			onRestForm();
			setPreviousTab(props.tab);  
		}
	}, [props.tab, previousTab]);

	const onChangeValueForm = (value: string, name: KeyForm) => {
		setValueForm(valueForm => ({
			...valueForm,
			[name]: value,
		}));
		setIsActiveConfirm(true);
	};

	const filterQuickDate = [
		{
			label: translate('page.orderOpen.filter.quickDate.30'),
			from: moment(new Date(new Date().setDate(new Date().getDate() - 30))).format('YYYY-MM-DD'),
		},
		{
			label: translate('page.orderOpen.filter.quickDate.90'),
			from: moment(new Date(new Date().setDate(new Date().getDate() - 90))).format('YYYY-MM-DD'),
		},
		{
			label: translate('page.orderOpen.filter.quickDate.180'),
			from: moment(new Date(new Date().setDate(new Date().getDate() - 180))).format('YYYY-MM-DD'),
		},
	];

	const typeFilter = [
		{ label: 'All', value: 'all' },
		{ label: 'Buy', value: 'buy' },
		{ label: 'Sell', value: 'sell' },
	];

	const resetButtonStyle = isActiveReset ? { backgroundColor: 'var(--main-color)', color: '#FFFFFF' } : {};
	const confirmButtonStyle = isActiveConfirm ? { backgroundColor: 'var(--main-color)', color: '#FFFFFF' } : {};

	const onSearch = () => {
		const { date_from, date_to, market, side } = valueForm;

		let dataFilter = props.data;
		if (market !== 'all') {
			dataFilter = dataFilter.filter((e: any) => e.market === market);
		}
		if (side !== 'all') {
			dataFilter = dataFilter.filter((e: any) => {
				const textSide = e.side || e.taker_type;
				return textSide === side;
			});
		}
		if (date_from !== '') {
			dataFilter = dataFilter.filter(
				e => moment(e.created_at, 'YYYYMMDD').valueOf() >= moment(date_from, 'YYYYMMDD').valueOf(),
			);
		}
		if (date_to !== '') {
			dataFilter = dataFilter.filter(
				e => moment(e.created_at, 'YYYYMMDD').valueOf() <= moment(date_to, 'YYYYMMDD').valueOf(),
			);
		}

		setIsActiveReset(true);
		setIsActiveConfirm(false);
		props.onFilter(dataFilter);
		props.handleCloseFilter();
	};

	const onRestForm = () => {
		setValueForm({ ...initialStateForm });
		setQuickDateActive(-1);
		setTypeActive(0);
		props.onRestFilter();
		setIsActiveReset(false);
	};

	const renderInputDate = (name: KeyForm) => {
		return (
			<input
				type="date"
				value={valueForm[name]}
				onChange={e => {
					onChangeValueForm(e.target.value, name);
				}}
			/>
		);
	};

	const renderTypeFilter = () => {
		return (
			<div className="mobile-orders-filter_item">
				<span>{translate('page.body.openOrders.header.status')}</span>
				<div className="mobile-orders-filter_item__container">
					{typeFilter.map((type, index) => (
						<div
							key={index}
							className={`mobile-orders-filter_item__tag ${typeActive === index ? 'active' : ''}`}
							onClick={() => {
								setTypeActive(index);
								onChangeValueForm(type.value, 'side');
							}}
						>
							<span>{type.label}</span>
						</div>
					))}
				</div>
			</div>
		);
	};

	const isShowFilterDate = props.tab !== 'open';

	return (
		<div className="mobile-orders-filter">
			<form >
				<div className="history-screen__filter__select d-flex align-items-center">
					{/* Market filter can be rendered here */}
				</div>
				<div className="history-screen__filter__select history-screen__filter__select--type ">
					{renderTypeFilter()}
				</div>
				<div style={{ flexBasis: '100%', height: 16 }}></div>
				{isShowFilterDate && (
					<>
						<div className="mobile-orders-filter_item">
							<span>{translate('page.orderOpen.filter.date')}</span>
							<div className="mobile-orders-filter_item__container">
								{filterQuickDate.map((item, index) => (
									<div
										key={index}
										className={`mobile-orders-filter_item__tag ${quickDateActive === index ? 'active' : ''}`}
										onClick={() => {
											onChangeValueForm(item.from, 'date_from');
											onChangeValueForm(
												item.from.length === 0 ? '' : moment(new Date()).format('YYYY-MM-DD'),
												'date_to',
											);
											setQuickDateActive(index);
										}}
									>
										{item.label}
									</div>
								))}
							</div>
						</div>
						<div className="mobile-orders-filter__date d-flex align-items-center">
							<div className="mobile-orders-filter__date__wrapper">
								{renderInputDate('date_from')}
								{translate('page.orderOpen.filter.date.to')}
								{renderInputDate('date_to')}
							</div>
						</div>
					</>
				)}
			</form>
			<div className="mobile-orders-filter__button">
				<button
					disabled={!isActiveReset}
					style={resetButtonStyle}
					className="mobile-orders-filter__search__btn confirm"
					onClick={onRestForm}
				>
					{translate('page.orderOpen.filter.reset.button')}
				</button>
				<button
					disabled={!isActiveConfirm}
					style={confirmButtonStyle}
					className="history-screen__filter__search__btn reset"
					onClick={onSearch}
				>
					{translate('page.order.filter.confirm')}
				</button>
			</div>
		</div>
	);
};
