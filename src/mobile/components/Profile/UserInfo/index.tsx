import * as React from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { alertPush, logoutFetch, selectUserInfo } from '../../../../modules';
import copyImage from './asset/copy.svg';
import { copy } from 'helpers';
import { Image } from 'antd';
import { useHistory } from 'react-router';
import { useTranslate } from 'hooks/useTranslate';
const UserInfoComponent = props => {
	const translate = useTranslate();
	const dispatch = useDispatch();
	const history = useHistory();

	const user = useSelector(selectUserInfo);
	const handleCopyText = (id: string) => {
		copy(id);
		dispatch(alertPush({ message: ['page.copy.text.success'], type: 'success' }));
	};
	const handleLogoutUser = () => {
		dispatch(logoutFetch());
		history.push('/login');
	};

	return (
		<div className="pg-mobile-user-info">
			<div className="pg-mobile-user-info-wrapper">
				<div className="pg-mobile-user-info__avatar">{user.email[0].toUpperCase()}</div>
				<div className="pg-mobile-user-info__email">
					<span>{user.email}</span>
					<div className="pg-mobile-user-info__uid">
						<div>
							<input id="mobile-profile-uid" value={user.uid} readOnly={true} />
							<Image
								onClick={() => handleCopyText('mobile-profile-uid')}
								src={copyImage}
								preview={false}
								width={16}
								alt="copy"
							/>
						</div>
					</div>
				</div>
			</div>
			<div className="drawer-item__logout">
						<button onClick={handleLogoutUser} >{translate('page.header.navbar.logout')}</button>
					</div>
		</div>
	);
};

export const UserInfo = React.memo(UserInfoComponent);
