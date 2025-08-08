import { CloseCircleOutlined, CloseOutlined } from '@ant-design/icons';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import { SearchIcon } from 'assets/icons';

interface Option {
	value: any,
	label: any,
    searchLabel?: string,
}

interface SelectModalProps {
	isOpen: boolean;
	onToggle: () => void;
	options: Array<Option>
	title?: string;
	onChooseOption: (...args: any) => void;
	showSearch?: boolean
}

export const SelectModal: React.FC<SelectModalProps> = ({ isOpen, title, onToggle, options, onChooseOption, showSearch = true }) => {
	const intl = useIntl();

	const [search, setSearch] = useState("");
	const displayOptions = showSearch ? options.filter((option) => {
        if (option.searchLabel) return option.searchLabel.includes(search);
        return option.value.includes(search);
    }) : options;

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
							placeholder='Search...'
						/>
					</div>
				</div>
				<div className="coin-modal__body">
					{displayOptions.map((item) => (
						<div
							key={item.value}
							className={`coin-modal__item`}
							onClick={() => {
								onChooseOption(item);
								onToggle();
							}}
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
