import React from 'react';

interface DrawerModalProps {
	isOpen: boolean;
	onToggle: () => void;
    onButtonPress?: () => void;
	title?: string;
    children: React.ReactNode;
    buttonLabel?: string;
}

export const DrawerModal: React.FC<DrawerModalProps> = ({ isOpen, title, onToggle, children, buttonLabel, onButtonPress = () => {} }) => {
	return (
		<div
			className={`coin-modal ${isOpen ? 'coin-modal--active' : ''}`}
			id='drawer-modal'
			onClick={onToggle}
		>
			<div className="coin-modal__container" onClick={(e) => e.stopPropagation()}>
				<div className="coin-modal__header">
					<div hidden={!title} className="coin-modal__header__title">{title}</div>
                    <div className="coin-modal__header__close" onClick={onToggle}>✖</div>
				</div>
				<div className="coin-modal__body" style={{ maxHeight: buttonLabel ? "51vh" : "63vh" }}>
					{children}
				</div>
				{buttonLabel && <div className="coin-modal__footer" onClick={onButtonPress}>
					{buttonLabel}
				</div>}
			</div>
		</div>
	);
};