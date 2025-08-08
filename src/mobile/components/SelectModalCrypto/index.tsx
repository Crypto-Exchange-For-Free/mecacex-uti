import { CloseCircleOutlined, CloseOutlined } from '@ant-design/icons';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import { SearchIcon } from 'assets/icons';
import { useTranslate } from 'hooks/useTranslate';

interface Option {
	value: any,
	label: any,
}

interface SelectModalProps {
	isOpen: boolean;
	onToggle: () => void;
	options: Array<Option>
	title?: string;
	onChooseOption: (...args: any) => void;
	showSearch?: boolean;
}

export const SelectModalCrypto: React.FC<SelectModalProps> = ({ isOpen, title, onToggle, options, onChooseOption, showSearch = true}) => {
	const intl = useIntl();
	const translate = useTranslate();

	const [search, setSearch] = useState("");
	const displayOptions = options.filter((option) => option.value.includes(search));

	function handleChoose(chooseItem) {
		onChooseOption(chooseItem);
		onToggle();
	}

	const trendingList = options.slice(0, 4);

	return (
		<div
			className={`coin-modal ${isOpen ? 'coin-modal--active' : ''}`}
			id='mobile-select-modal'
			onClick={onToggle}
		>
			<div className="coin-modal__container" onClick={(e) => e.stopPropagation()}>
				<div className="coin-modal__header">
					<div hidden={!title} className="coin-modal__header__title">{title}</div>
					<div className="coin-modal__header__search" hidden={!showSearch}>
						<SearchIcon className='coin-modal__header__search__icon'/>
						<input
							className='coin-modal__header__search__input'
							value={search}
							onChange={(e) => setSearch(e.target.value)}
							placeholder={translate('page.mobile.wallets.select.search.placeholder')}
						/>
					</div>
					<div className="coin-modal__header__trending">
						<div className="coin-modal__header__trending__title">
							{translate('page.mobile.wallets.select.trendingCrypto.title')}
						</div>
						<div className="coin-modal__header__trending__list">
							{trendingList.map((item) => (
								<div
									key={item.value}
									className="coin-modal__header__trending__list__item"
									onClick={() => handleChoose(item)}
								>{item.label}</div>
							))}
						</div>
					</div>
					<div className="coin-modal__header__body-title">
						{translate('page.mobile.wallets.select.cryptoList.title')}
					</div>
				</div>
				<div className="coin-modal__body">
					{displayOptions.map((item) => (
						<div
							key={item.value}
							className={`coin-modal__item`}
							onClick={() => handleChoose(item)}
						>
							{item.label}
						</div>
					))}
				</div>
				<div className="coin-modal__footer" onClick={onToggle}>
					{intl.formatMessage({ id: 'page.body.wallet.modal.cancel' })}
				</div>
			</div>
		</div>
	);
};
