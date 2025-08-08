import { SearchIcon } from 'assets/icons';
import { LockIcon } from 'assets/images/LockIcon';
import SelectStyles from 'configs/walletSelectStyle';
import { DepositLoading } from 'containers/Deposit/DepositAddress/loading';
import { useTranslate } from 'hooks/useTranslate';
import { DepositBody, SelectModal } from 'mobile/components';
import { selectUserInfo } from 'modules';
import { walletsAddressFetch, walletsFetch } from 'modules/user/wallets/actions';
import { selectChildCurrencies, selectChildCurrenciesLoading, selectCurrecyIdWalletsObj } from 'modules/user/wallets/selectors';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router';
import Select from 'react-select';
import appRouter from 'routes/AppRoute';

interface DepositAddressProps {
	currentNetwork: string;
	changeNetwork: (selectedCurrencyID: string) => void;
	defaultNetwork?: string;
	setStepActive?: (prevState: number) => void;
}

const DepositAddressNote = React.memo((props: { currency: string }) => {
	const translate = useTranslate();

	return (
		<div className="col-12 d-flex justify-content-between deposit-address-note">
			<p className="pr-5">
				<strong>
					{translate('page.body.wallet.deposit.note.title', { network_id: props?.currency?.toUpperCase() })}
				</strong>
				<br />
				{translate('page.body.wallet.deposit.note.description', { network_id: props?.currency?.toUpperCase() })}
			</p>
		</div>
	);
});

export const DepositAddress: React.FC<DepositAddressProps> = React.memo((props: DepositAddressProps) => {
	const { currentNetwork, changeNetwork, defaultNetwork, setStepActive } = props;
	const { currency_id } = useParams<{ currency_id: string }>();

	const translate = useTranslate();
	const dispatch = useDispatch();
	const intl = useIntl();
	const selectRef = React.useRef<Select | null>(null);
	const user = useSelector(selectUserInfo);

	const [showModal, setShowModal] = React.useState<boolean>(false);
	function toggleModal() { setShowModal(!showModal); }

	const isFetchChildCurrenciesLoading = useSelector(selectChildCurrenciesLoading);
	const childCurrencies = useSelector(selectChildCurrencies);
	const walletObj = useSelector(selectCurrecyIdWalletsObj) || {};

	const currencyWallets = React.useMemo(
		() =>
			childCurrencies.map(childCurrency => {
				return {
					...childCurrency,
					wallet: walletObj[childCurrency.id],
				};
			}),
		[childCurrencies, walletObj],
	);

	const mainWallet = React.useMemo(() => currencyWallets[0], [currencyWallets, currency_id]);

	const isAccountActivated = React.useMemo(() => mainWallet?.wallet?.type === 'fiat' || Boolean(mainWallet?.wallet?.balance), [
		mainWallet,
	]);

	const handleGenerateAddress = React.useCallback((wallet: { address?: string; type?: string; currency: string }) => {
		if (!wallet.address && wallet.type !== 'fiat') {
			dispatch(walletsAddressFetch({ currency: wallet.currency }));
			dispatch(walletsFetch());
		}
	}, []);

	const options = React.useMemo(
		() =>
			currencyWallets.map(item => {
				return { value: item.id, label: item.blockchain_name };
			}),
		[currencyWallets],
	);

	const currentWalletObj = React.useMemo(
		() =>
			currencyWallets.find(item => {
				return item.id === currentNetwork;
			}),
		[currencyWallets, currentNetwork],
	);

	const isCheckdepositAddress: boolean = React.useMemo(() => {
		return Boolean(currentWalletObj) && !Boolean(currentWalletObj?.wallet.depositAddress);
	}, [currentWalletObj]);

	React.useEffect(() => {
		if (isCheckdepositAddress) {
			handleGenerateAddress({
				address: currentWalletObj?.wallet.address,
				type: currentWalletObj?.wallet.type,
				currency: currentWalletObj?.wallet.currency || '',
			});
		}
	}, [isCheckdepositAddress, currentNetwork]);
	const redirectToEnable2fa = () => appRouter.redirectToEnable2Fa(user.otp)
	const renderOtpDisabled = () => {
		return (
			<React.Fragment>
				<p className="pg-wallet__enable-2fa-message">
					{intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.content.enable2fa' })}
				</p>
				<Button
					block={true}
					onClick={redirectToEnable2fa}
					size="lg"
					variant="primary"
					className='pg-wallet__enable-2fa-button'
				>
					{intl.formatMessage({ id: 'page.body.wallets.tabs.deposit.content.enable2faButton' })}
				</Button>
			</React.Fragment>
		);
	};
	const renderDepositContent = () => {
		return (
			<div className="content">
				<DepositLoading show={isFetchChildCurrenciesLoading} />
				<div className="deposit-step-title" style={{ marginTop: 31, marginLeft: 2, paddingTop: 4 }}>
					{translate('page.body.wallet.deposit.depositDetails')}
				</div>
				{currentWalletObj &&
					(user?.otp ? (
						<div style={{ position: 'relative', width: '100%', height: '100%' }}>
							{currentWalletObj?.deposit_enabled ? (
								<div className="wallet-deposit-body">
									<DepositBody
										currency={currentWalletObj}
										wallet={currentWalletObj?.wallet}
										isAccountActivated={isAccountActivated}
									/>
									<div className="row mt-5">
										<DepositAddressNote currency={currentWalletObj?.id} />
									</div>
								</div>
							) : (
								<div className="blur-disabled">
									<LockIcon className="pg-blur__content__icon" />
									{intl.formatMessage({
										id: 'page.depositAddress.deposit.disabled',
									})}
								</div>
							)}
						</div>
					) : (
						renderOtpDisabled()
					))}
			</div>
		);
	};

	function handleSelectChoose(selectedOption) {
		changeNetwork(selectedOption.value);
		selectRef.current.blur();
		setStepActive && setStepActive(2);
	}

	return (
		<div id="mobile-deposit-address">
			<div
				className="d-flex flex-column justify-content-between h-100"
			>
				<div>
					{/* <div className="row">
						<div className="col-12 d-flex justify-content-between">
							<h4>{translate('page.body.wallet.depositNetwork')}</h4>
							<a
								href="https://fcex.gitbook.io/docs/beginners-guide/how-do-i-deposit-coins"
								style={{ textDecoration: 'none' }}
								target="blank"
							>
								{translate('page.body.wallet.deposit.tutorial')}
							</a>
						</div>
					</div> */}
					<div className="row">
						<div className="col-12">
							<div className="react-dropdown">
								<div className="deposit-address__select-container" onClick={toggleModal} style={{ position: "relative" }}>
									<div style={{ position: 'absolute', width: "100%", height: "100%", zIndex: 998 }}></div>
									<Select
										ref={selectRef}
										backspaceRemovesValue={false}
										isClearable={false}
										options={options}
										styles={{
                                            ...SelectStyles,
											placeholder: (provided, state) => ({
												...provided,
												color: 'rgba(101, 107, 126, 1)',
												fontSize: ".875rem",
											}),
                                            singleValue: (provided, state) => ({
                                                ...provided,
                                                fontSize: "var(--fs-text)",
                                                color: '#fff',
                                            }),
                                        }}
										placeholder={
											<div className='d-flex align-items-center'>
												<SearchIcon />
												<span className='ml-3'>{translate('page.mobile.wallet.deposit.selectTitle')}</span>
											</div>
										}
										value={options.find(option => option.value === currentNetwork) || ''}
										onChange={handleSelectChoose}
										tabSelectsValue={false}
										className={`react-dropdown ${
											currentNetwork !== 'default' ? 'react-dropdown--active' : ''
										}`}
									/>
								</div>
							</div>
							{/* {!currentWalletObj && (
								<div
									className="position-relative  col-12 d-flex justify-content-center algin-items-center"
									style={{
										lineHeight: 2,
									}}
								>
									<p className="pr-5">{translate('page.body.wallet.withdraw.description')}</p>
								</div>
							)} */}
							{renderDepositContent()}
						</div>
					</div>
				</div>
			</div>
			<SelectModal
				isOpen={showModal}
				onToggle={toggleModal}
				options={options}
				title={translate('page.body.wallet.deposit.selectNerwork')}
				onChooseOption={handleSelectChoose}
			/>
		</div>
	);
});
