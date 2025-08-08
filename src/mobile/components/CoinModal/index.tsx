import { CloseCircleOutlined, CloseOutlined } from '@ant-design/icons';
import React from 'react';
import { useIntl } from 'react-intl';

interface CoinModalProps {
	isOpen: boolean;
	onToggle: () => void;
	currencies: Array<{
		id: string;
		blockchain_key: string;
		blockchain_name: string;
	}>;
	title?: string;
	currentNetwork: string;
	onChangeNetwork: (network: string) => void;
}

const CoinModal: React.FC<CoinModalProps> = ({ isOpen, onToggle, currencies, currentNetwork, onChangeNetwork, title }) => {
	const intl = useIntl();
	return (
		<div className={`coin-modal ${isOpen ? 'coin-modal--active' : ''}`}>
			<div className="coin-modal__container">
				<div className="coin-modal__header">
					<div className="coin-modal__header__title">{title}</div>
					<div className="coin-modal__header__close" onClick={onToggle}>
						<CloseCircleOutlined />
					</div>
				</div>
				<div className="coin-modal__body">
					{currencies.map(item => (
						<div
							key={item.blockchain_key}
							className={`coin-modal__item ${
								currentNetwork === item.id ? 'coin-modal__item--active' : ''
							}`}
							onClick={() => onChangeNetwork(item.id)}
						>
							{item.blockchain_name}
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

export default CoinModal;
