import classNames from 'classnames';
import _round from 'lodash/round';
import _toLower from 'lodash/toLower';
import _toUpper from 'lodash/toUpper';
import React, { useState } from 'react';
import Countdown from 'react-countdown';

import { CurrencyIcon } from 'components/CurrencyIcon';
import { setDocumentTitle } from 'helpers';
import { Stake } from 'modules/plugins/staking';
import { ProgressBar } from 'react-bootstrap';
import { useIntl } from 'react-intl';
import { useHistory } from 'react-router';
import { formatNumberByMilestone } from './../../../../helpers/formatNumberStandard';

interface StakeItemProps {
	key: number | string;
	stakeItem: Stake;
}

export const StakeItem = (props: StakeItemProps) => {
	const intl = useIntl();
	setDocumentTitle(intl.formatMessage({ id: 'page.stake.setDocument' }));

	const [selectedDurationIndexState, setSelectedDurationIndexState] = useState(0);
	const [progressState, setProgressState] = React.useState('');

	const { stakeItem } = props;

	const handleSelectDuration = (index: number) => {
		setSelectedDurationIndexState(index);
	};

	const history = useHistory();

	const handleGoStacking = () => {
		const location = {
			pathname: `/invest-pool/detail/${stakeItem.stake_id}`,
		};
		history.push(location);
	};

	const isStakeSoldOut: boolean =
		Number(stakeItem.total_amount) === 0 ? false : Number(stakeItem.cap_amount) >= Number(stakeItem.total_amount);

	const isStakeStatusEnded: boolean = _toLower(stakeItem.status) === 'ended';
	const isStakeStatusUpcoming: boolean = _toLower(stakeItem.status) === 'upcoming';
	const isStakeRunning: boolean = _toLower(stakeItem.status) === 'running';

	React.useEffect(() => {
		const totalAmount: number = Number(stakeItem.total_amount);
		const totalCap: number = Number(stakeItem.cap_amount);
		const percent = ((totalCap / totalAmount) * 100).toFixed(2);
		setProgressState(percent);
	}, [stakeItem]);

	const renderer = ({ days, hours, minutes, seconds, completed }) => {
		if (completed) {
			// render a completed state
			// window.location.reload(false);
			return (
				<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown d-flex justify-content-center align-items-center flex-wrap">
					<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown__item ">
						{0}
						<br />
						days
					</div>
					<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown__item ">
						{0}
						<br />
						hours{' '}
					</div>
					<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown__item  ">
						{0} <br />
						minutes
					</div>
					<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown__item ">
						{0} <br />
						seconds
					</div>
				</div>
			);
		} else {
			// render a countdown
			return (
				<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown d-flex justify-content-center align-items-center flex-wrap">
					<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown__item ">
						{days}
						<br />
						days
					</div>
					<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown__item ">
						{hours}
						<br />
						hours{' '}
					</div>
					<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown__item  ">
						{minutes} <br />
						minutes
					</div>
					<div className="desktop-staking-list-screen__staking-list__stake-item__timer__countdown__item ">
						{seconds} <br />
						seconds
					</div>
				</div>
			);
		}
	};
	const renderStakeButton = () => {
		const buttonClassName = 'desktop-staking-list-screen__staking-list__stake-item__btn';

		const buttonName = () => {
			if (isStakeStatusEnded) {
				return intl.formatMessage({ id: 'page.stake.item.info.button.ended' });
			}
			if (isStakeStatusUpcoming) {
				return intl.formatMessage({ id: 'page.stake.item.info.button.upComing' });
			}
			if (isStakeSoldOut) {
				return intl.formatMessage({ id: 'page.stake.item.info.button.view' });
			}
			return intl.formatMessage({ id: 'page.stake.item.info.button.stakeNow' });
		};

		return (
			<button
				onClick={() =>
					(isStakeSoldOut || isStakeRunning) && !isStakeStatusEnded && !isStakeStatusUpcoming && handleGoStacking()
				}
				className={classNames(
					'btn',
					buttonClassName,
					{ [`${buttonClassName}--sold-out`]: isStakeStatusEnded },
					{ [`${buttonClassName}--upcoming`]: isStakeStatusUpcoming },
					// Case stake is still running but it's sold out
					{ [`${buttonClassName}--view`]: isStakeRunning && isStakeSoldOut },
					// Case stake is still running but it's not sold out
					{ [`${buttonClassName}--stake`]: isStakeRunning && !isStakeSoldOut },
				)}
			>
				{buttonName()}
			</button>
		);
	};

	return (
		<tr className="desktop-staking-list-screen__staking-list__stake-item">
			<td>
				<CurrencyIcon
					className="desktop-staking-list-screen__staking-list__stake-item__img"
					currency_id={stakeItem.currency_id}
					alt={stakeItem.currency_id}
				/>

				{_toUpper(stakeItem.currency_id)}
			</td>
			<td className="desktop-staking-list-screen__staking-list__stake-item__estAPY">
				{stakeItem.rewards.length === 0 ? 0 : Number(stakeItem.rewards[selectedDurationIndexState].annual_rate) * 100}%
			</td>
			<td className="desktop-staking-list-screen__staking-list__stake-item__durations">
				<div className="d-flex w-100">
					{stakeItem.rewards.map((reward, index: number) => {
						const active: string = index === selectedDurationIndexState ? 'active' : '';

						return (
							<button
								key={index}
								onClick={() => handleSelectDuration(index)}
								className={`btn durations__btn ${active} col-md-3`}
							>
								{Number(reward.period)}
							</button>
						);
					})}
				</div>
			</td>
			<td className="desktop-staking-list-screen__staking-list__stake-item__locked-amount">
				<span className="text-center">
					{_round(Number(stakeItem.min_amount), 2)} {_toUpper(stakeItem.currency_id)}
				</span>
				<section className="desktop-staking-list-screen__staking-list__stake-item__progress d-flex flex-row justify-content-between align-items-end">
					<div style={{ position: 'relative', width: '100%' }}>
						<ProgressBar
							style={{ width: '100%', background: 'var(--body-background-color)', height: '30px' }}
							animated
							now={Number(progressState)}
						/>
						<div
							className="text-white d-flex justify-content-around align-items-center"
							style={{
								position: 'absolute',
								top: '0',
								left: '0',
								width: '100%',
								height: '100%',
								padding: '0 1rem',
							}}
						>
							<span>{formatNumberByMilestone(Number(stakeItem.cap_amount), 100000000)}</span>
							<span hidden={Number(stakeItem.total_amount) <= 0}> / </span>
							<span hidden={Number(stakeItem.total_amount) <= 0}>
								{formatNumberByMilestone(Number(stakeItem.total_amount), 100000000)}
							</span>
						</div>
					</div>
				</section>
			</td>
			<td>
				<div className="desktop-staking-list-screen__staking-list__stake-item__timer">
					<div hidden={stakeItem.status !== 'upcoming'}>
						<Countdown date={new Date(stakeItem.start_time)} renderer={renderer} />
					</div>
					<div hidden={stakeItem.status !== 'running'}>
						<Countdown date={new Date(stakeItem.end_time)} renderer={renderer} />
					</div>
					<div hidden={stakeItem.status !== 'ended'}>
						<Countdown date={new Date(stakeItem.end_time)} renderer={renderer} />
					</div>
				</div>
			</td>
			<td style={{ textAlign: 'right', position: 'relative' }}>
				{isStakeSoldOut && (
					<div className="desktop-staking-list-screen__staking-list__stake-item__sold-out-badge">
						{intl.formatMessage({ id: 'page.stake.item.info.badge.soldOut' })}
					</div>
				)}
				{renderStakeButton()}
			</td>
		</tr>
	);
};
