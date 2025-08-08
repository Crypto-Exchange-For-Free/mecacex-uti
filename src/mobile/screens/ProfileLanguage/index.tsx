import classnames from 'classnames';
import { LANGUAGES } from 'constants/index';
import * as React from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router';
import {
	changeLanguage,
	changeUserDataFetch,
	LanguageCode,
	selectCurrentLanguage,
	selectUserInfo,
	selectUserLoggedIn,
} from '../../../modules';
import { CheckIcon } from '../../assets/images/CheckIcon';
import { Subheader } from '../../components/Subheader';

const ProfileLanguageMobileScreenComponent: React.FC = () => {
	const dispatch = useDispatch();
	const intl = useIntl();
	const history = useHistory();
	const user = useSelector(selectUserInfo);
	const isLoggedIn = useSelector(selectUserLoggedIn);
	const currentLanguage = useSelector(selectCurrentLanguage);

	const handleChangeLanguage = (language: LanguageCode) => {
		if (isLoggedIn) {
			const data = user.data && JSON.parse(user.data);

			if (data && data.language && data.language !== language) {
				const payload = {
					...user,
					data: JSON.stringify({
						...data,
						language,
					}),
				};

				dispatch(changeUserDataFetch({ user: payload }));
			}
		}

		dispatch(changeLanguage(language));
	};

	const renderLanguageListItem = (code: LanguageCode) => {
		const listItemClassName = classnames('pg-mobile-profile-language-screen__list__item', {
			'pg-mobile-profile-language-screen__list__item--active': code === currentLanguage,
		});

		return (
			<div className={listItemClassName} onClick={() => handleChangeLanguage(code)}>
				<span>{intl.formatMessage({ id: `page.language.${code}` })}</span>
				<CheckIcon />
			</div>
		);
	};

	return (
		<React.Fragment>
			<Subheader
				title={intl.formatMessage({ id: 'page.mobile.profile.language.title' })}
				backTitle={intl.formatMessage({ id: 'page.body.profile.header.account' })}
				onGoBack={() => history.push('/profile')}
			/>
			<div className="pg-mobile-profile-language-screen">
				<div className="pg-mobile-profile-language-screen__list">
					{LANGUAGES.map(language => {
						return renderLanguageListItem(language.code);
					})}
				</div>
			</div>
		</React.Fragment>
	);
};

export const ProfileLanguageMobileScreen = React.memo(ProfileLanguageMobileScreenComponent);
