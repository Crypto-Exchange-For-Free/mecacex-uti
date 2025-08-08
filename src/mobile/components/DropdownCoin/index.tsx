import React from 'react';
import { ArrowDropIcon } from 'assets/images/ArrowDropIcon';

interface DropdownCoinProps {
	currentWalletsOpinion?: {
		icon_url: string;
		blockchain_name: string;
	};
	title?: string;
	handleStateModal: () => void;
}

const DropdownCoin: React.FC<DropdownCoinProps> = ({ currentWalletsOpinion, handleStateModal, title }) => {
	return (
		<div className="dropdown-coin" onClick={handleStateModal}>
			{currentWalletsOpinion ? (
				<div className="dropdown-coin__info">
					<img src={currentWalletsOpinion.icon_url} alt="Coin img" />
					<div className="coin-id">{currentWalletsOpinion.blockchain_name}</div>
				</div>
			) : (
				<span>{title}</span>
			)}
			<ArrowDropIcon className="dropdown-coin__icon" />
		</div>
	);
};

export default DropdownCoin;
