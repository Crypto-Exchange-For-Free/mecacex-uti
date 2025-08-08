import { formatDistance } from 'date-fns';
import { selectPaypalLatestDepositData } from 'modules/plugins/fiat/paypal';
import React from 'react';
import { useSelector } from 'react-redux';

export const LatestSummaryTable = () => {
	const latestDeposit = useSelector(selectPaypalLatestDepositData);

	return (
		<table className="table table-bordered bg-white">
			<tbody>
				<tr>
					<th scope="row">1</th>
					<td>Deposit ID</td>
					<td>{latestDeposit?.id ?? 'No Value Set'}</td>
				</tr>
				<tr>
					<th scope="row">2</th>
					<td>Deposit Amount</td>
					<td>${latestDeposit?.amount ?? 'No Value Set'}</td>
				</tr>
				<tr>
					<th scope="row">3</th>
					<td>Fee</td>
					<td>${latestDeposit?.depositFee ?? 'No Value Set'}</td>
				</tr>

				<tr>
					<th scope="row">5</th>
					<td>Created</td>
					<td>
						{latestDeposit && latestDeposit.createdAt
							? formatDistance(new Date(latestDeposit.createdAt), new Date(), { includeSeconds: true })
							: 'No Value Set'}
					</td>
				</tr>
			</tbody>
		</table>
	);
};
