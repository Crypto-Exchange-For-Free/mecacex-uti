// import classnames from 'classnames';
import * as React from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import styled from 'styled-components';
// import { LockIcon } from '../../assets/images/LockIcon';
// import { formatCCYAddress } from '../../helpers';
// import { DepositFiat } from '../DepositFiat';
import { selectUserInfo } from 'modules/user/profile/selectors';
import { selectWalletAddress, selectWalletAddressLoading } from 'modules/user/wallets/selectors';
import { alertPush } from 'modules/public/alert/actions';
import { LoadingGif } from 'components/LoadingGif';
import { formatCCYAddress } from 'helpers';
import { LockIcon } from 'assets/images/LockIcon';
import { DepositFiat } from 'components';
import { DepositCrypto } from '../DepositCrypto';

const BlurDisable = styled.div`
	position: absolute;
	content: '';
	width: 100%;
	height: 100%;
	top: 0;
	left: 0;
	align-items: center;
	-webkit-backdrop-filter: blur(10px);
	backdrop-filter: blur(10px);
	background: var(--body-background-color-level-6);
	display: flex;
	height: 100%;
	justify-content: center;
	z-index: 10;
	flex-direction: column;
	min-height: 200px;
`;

const WalletDepositBodyComponent = props => {
	const { addressDepositError, wallet, currency } = props;
	const intl = useIntl();
	const user = useSelector(selectUserInfo);
	const walletLoading = useSelector(selectWalletAddressLoading);

	const dispatch = useDispatch();

	const label = React.useMemo(() => intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.ccy.message.address' }), [intl]);
	const handleOnCopy = () => {
		dispatch(alertPush({ message: ['page.body.wallets.tabs.deposit.ccy.message.success'], type: 'success' }));
	};

	const renderDeposit = (isAccountActivated: boolean) => {
		const translate = (id: string) => intl.formatMessage({ id });

		const textDepositFee = `${intl.formatMessage(
			{ id: 'page.body.wallets.tabs.deposit.ccy.message.depositfee' },
			{ deposit_fee: Number(3) ?? 'Unavailble', unit: '%' },
			// { deposit_fee: Number(currency.deposit_fee) ?? 'Unavailble', unit: '%' },
		)}`;

		const error = addressDepositError
			? intl.formatMessage({ id: addressDepositError.message[0] })
			: intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.ccy.message.error' });

		const walletAddress = formatCCYAddress(wallet.currency, wallet?.depositAddress);
		const buttonLabel = `
              ${translate('page.body.wallets.tabs.deposit.ccy.button.generate')} ${wallet.currency.toUpperCase()} ${translate(
			'page.body.wallets.tabs.deposit.ccy.button.address',
		)}`;

		const title = React.useMemo(() => intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.fiat.message1' }), []);

		const description = React.useMemo(() => intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.fiat.message2' }), []);

		if (walletLoading || !walletAddress) {
			return (
				<div className="d-flex justify-content-center">
					<LoadingGif />
				</div>
			);
		}

		if (wallet.type === 'coin') {
			return (
				<div style={{ position: 'relative' }}>
					{!currency?.deposit_enabled ? (
						<BlurDisable>
							<LockIcon className="pg-blur__content__icon" />
							{translate('page.depositAddress.deposit.disabled')}
						</BlurDisable>
					) : (
						<DepositCrypto
							wallet_index={props.wallet_index}
							data={walletAddress}
							handleOnCopy={handleOnCopy}
							error={error}
							textDepositFee={textDepositFee}
							disabled={walletAddress === ''}
							copiableTextFieldText={`${wallet.currency.toUpperCase()} ${label}`}
							copyButtonText={intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.ccy.message.button' })}
							handleGenerateAddress={props.handleGenerateAddress}
							buttonLabel={buttonLabel}
							isAccountActivated={isAccountActivated}
						/>
					)}
				</div>
			);
		} else {
			return (
				<React.Fragment>
					{!currency?.deposit_enabled ? (
						<BlurDisable>
							<LockIcon className="pg-blur__content__icon" />
							{translate('page.depositAddress.deposit.disabled')}
						</BlurDisable>
					) : null}
					<DepositFiat title={title} description={description} uid={user ? user.uid : ''} />
				</React.Fragment>
			);
		}
	};

	return <div className="cr-wallet-deposit-body">{renderDeposit(props.isAccountActivated)}</div>;
};

const DepositBody = WalletDepositBodyComponent;

export { DepositBody };
