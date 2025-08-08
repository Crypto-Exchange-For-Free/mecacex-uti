import { setDocumentTitle } from 'helpers';
import { useWalletsFetch } from 'hooks';
import { getKycStatus, getUserActivity, selectKycStatus, selectUserActivity, selectUserInfo } from 'modules';
import * as React from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import accountIcon from './assets/account.svg';
import idVerificationIcon from './assets/idVerification.svg';
import apiKeyIcon from './assets/apiKey.svg';
import activityIcon from './assets/activity.svg';
import { ProfileAccountSecurity } from './components/ProfileAccountSecurity';
import { ProfileActivity } from './components/ProfileActivity';
import { Profile2FaModal } from './containers/Profile2FaModal';
import { ProfileChangePasswordModal } from './containers/ProfileChangePasswordModal';
import { useTranslate } from 'hooks/useTranslate';
import ProfileKyc from './components/ProfileKyc';
import { useLocation } from 'react-router';
import { ProfileApiKeys } from 'containers';

export const ProfileScreen: React.FC = () => {
	const dispatch = useDispatch();
	useWalletsFetch();
	const intl = useIntl();
	const translate = useTranslate();
	const location = useLocation();
	const queryParams = new URLSearchParams(location.search);
	const queryAction = queryParams.get('action');
	const [showChange, setShowChange] = React.useState(false);
	const [show2Fa, setShow2Fa] = React.useState(!queryAction ? false : queryAction =='2fa');

	const userActivity = useSelector(selectUserActivity);
	const user = useSelector(selectUserInfo);

	const kycStatus = useSelector(selectKycStatus);
	React.useEffect(() => {
		dispatch(getKycStatus());
	}, []);

	const lastLogin = userActivity.find(act => act.action === 'login');

	const [navActive, setNavActive] = React.useState(0);

	const kycClassName = navActive === 2 ? 'kyc' : '';
	React.useEffect(()=>{
		setNavActive(queryAction ==='kyc'  ? 2 : 0);
	},[queryAction])

	const profileNav = [
		{
			title: translate('page.profile.nav.accountSecurity'),
			iconUrl: accountIcon,
		},
		// {
		// 	title: "TradingView Alerts",
		// 	iconUrl: tradingViewIcon,
		// },
		{
			title: translate('page.profile.nav.activity'),
			iconUrl: activityIcon,
		},
		{
			title: translate('page.profile.nav.idVerification'),
			iconUrl: idVerificationIcon,
		},
		{
			title: intl.formatMessage({ id: 'page.profile.apiKeys.title.myApi' }),
			iconUrl: apiKeyIcon,
		},
	];

	React.useEffect(() => {
		dispatch(getUserActivity({ page: 0, limit: 25 }));
	}, []);

	React.useEffect(() => {
		setDocumentTitle(intl.formatMessage({ id: 'page.profile.documentTitle' }));
	}, []);

	function handleNavClick(choice: number) {
		if (choice !== navActive) setNavActive(choice);
	}

	return (
		<>
			<div className="td-pg-profile">
				<div className="td-pg-profile__nav">
					<div className="td-pg-profile__nav__title">{translate('page.profile.nav.title')}</div>
					<div className="td-pg-profile__nav__select">
						{profileNav.map((item, index) => (
							<div
								key={item.title}
								className={`td-pg-profile__nav__select__item${index === navActive ? '--active' : ''}`}
								onClick={() => handleNavClick(index)}
							>
								<img  src={item.iconUrl} alt="image" />
								<div>{item.title}</div>
							</div>
						))}
					</div>
				</div>

				<div className={`td-pg-profile__content ${kycClassName}`}>
					{navActive === 0 && (
						<ProfileAccountSecurity
							user={user}
							buttonFunctions={{
								setShow2Fa,
								setShowChange,
							}}
							lastLogin={lastLogin}
						/>
					)}
					{/* {navActive === 1 && ProfileTradingViewAlert()} */}
					{navActive === 1 && <ProfileActivity userActivity={userActivity} />}
					{navActive === 2 && <ProfileKyc kycStatus={kycStatus} />}
					{navActive === 3 && <ProfileApiKeys />}
				</div>

				<div className="td-pg-profile__modal">
					{ProfileChangePasswordModal(showChange, setShowChange)}
					{<Profile2FaModal  showModal2Fa={show2Fa} setShowModal2Fa={setShow2Fa} otp={user.otp}  />}
				</div>
			</div>

			{/* <div className="td-pg-profile">
				<ProfileQuickContainer />
				<Container fluid>
					<ProfileActiveStep />
					<div className="td-pg-profile__content">
						<ProfileAccountActivity />
						<ProfileSecurity />
						<ProfileAnnouncements />
						<LinkCustom
							to="/task-center"
							className="td-pg-profile--bg td-pg-profile--radius td-pg-profile__content__item td-pg-profile__content__item--no-content td-pg-profile__task-center"
						>
							<div
								className="td-pg-profile__content__item__header"
								style={{
									background: 'var(--body-background-color)',
								}}
							>
								<div className="td-pg-profile__content__item__header__title">
									{intl.formatMessage({ id: 'page.profile.taskCenter.title' })}
								</div>
								<div className="td-pg-profile__content__item__header__desc">
									{intl.formatMessage({ id: 'page.profile.taskCenter.view' })}
								</div>
								<div className="td-pg-profile__content__item__header__to-page">
									<svg width="9" height="12" viewBox="0 0 9 12" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path
											d="M2.01986 0L0.609863 1.41L5.18986 6L0.609863 10.59L2.01986 12L8.01986 6L2.01986 0Z"
											fill="#848E9C"
										/>
									</svg>
								</div>
							</div>
						</LinkCustom>
					</div>
				</Container>
			</div> */}
		</>
	);
};
