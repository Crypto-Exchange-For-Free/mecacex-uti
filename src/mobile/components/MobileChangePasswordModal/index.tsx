import React, { useState } from 'react';
import classnames from 'classnames';
import { changePasswordFetch } from 'modules';
import { useDispatch } from 'react-redux';
import { NewCustomInput, NewModal } from 'components';
import { FormattedMessage, useIntl } from 'react-intl';
import { Button } from 'react-bootstrap';
import { PASSWORD_REGEX } from 'helpers';
interface Props {
	showChange: boolean;
	setShowChange: (status: boolean) => void;
}
export function MobileChangePasswordModal({ showChange, setShowChange }: Props) {
	const dispatch = useDispatch();
	const intl = useIntl();

	const [formPassword, setFormPassword] = React.useState({
		oldPassword: '',
		newPassword: '',
		confirmationPassword: '',
	});

	const [formPasswordFocus, setFormPasswordFocus] = React.useState({
		oldPasswordFocus: false,
		newPasswordFocus: false,
		confirmPasswordFocus: false,
	});

	const handleFieldPassword = (field: string, value: string) => {
		setFormPassword(prev => ({
			...prev,
			[field]: value,
		}));
	};

	const handleFieldFocus = (field: string) => {
		setFormPasswordFocus(prev => ({
			...prev,
			[field]: !prev[field],
		}));
	};

	const isValidForm = () => {
		const { confirmationPassword, oldPassword, newPassword } = formPassword;
		const isNewPasswordValid = newPassword.match(PASSWORD_REGEX);
		const isConfirmPasswordValid = newPassword === confirmationPassword;

		return oldPassword && isNewPasswordValid && isConfirmPasswordValid;
	};

	const handleChangePassword = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		e.stopPropagation();

		dispatch(
			changePasswordFetch({
				confirm_password: formPassword.confirmationPassword,
				old_password: formPassword.oldPassword,
				new_password: formPassword.newPassword,
			}),
		);
	};

	const renderBodyModalChangePassword = () => {
		const { oldPassword, newPassword, confirmationPassword } = formPassword;
		const { oldPasswordFocus, newPasswordFocus, confirmPasswordFocus } = formPasswordFocus;

		const oldPasswordClass = classnames('td-email-form__group', 'td-email-form__group--focused');

		const newPasswordClass = classnames('td-email-form__group', 'td-email-form__group--focused');

		const confirmPasswordClass = classnames('td-email-form__group', 'td-email-form__group--focused');

		return (
			<form className="td-email-form" onSubmit={handleChangePassword}>
				<div className={oldPasswordClass}>
					<NewCustomInput
						type="password"
						label={intl.formatMessage({ id: 'page.body.profile.header.account.content.password.old' })}
						placeholder={intl.formatMessage({
							id: 'page.body.profile.header.account.content.password.old',
						})}
						defaultLabel="Old password"
						handleChangeInput={value => {
							handleFieldPassword('oldPassword', value);
						}}
						inputValue={oldPassword}
						handleFocusInput={() => {
							handleFieldFocus('oldPasswordFocus');
						}}
						classNameLabel="td-email-form__label"
						classNameInput="td-email-form__input"
						autoFocus={true}
					/>
				</div>
				<div className={newPasswordClass}>
					<NewCustomInput
						type="password"
						label={intl.formatMessage({ id: 'page.body.profile.header.account.content.password.new' })}
						placeholder={intl.formatMessage({
							id: 'page.body.profile.header.account.content.password.new',
						})}
						defaultLabel="New password"
						handleChangeInput={value => {
							handleFieldPassword('newPassword', value);
						}}
						inputValue={newPassword}
						handleFocusInput={() => {
							handleFieldFocus('newPasswordFocus');
						}}
						classNameLabel="td-email-form__label"
						classNameInput="td-email-form__input"
						autoFocus={false}
					/>
				</div>
				<div className={confirmPasswordClass}>
					<NewCustomInput
						type="password"
						label={intl.formatMessage({ id: 'page.body.profile.header.account.content.password.conf' })}
						placeholder={intl.formatMessage({
							id: 'page.body.profile.header.account.content.password.conf',
						})}
						defaultLabel="Password confirmation"
						handleChangeInput={value => {
							handleFieldPassword('confirmationPassword', value);
						}}
						inputValue={confirmationPassword}
						handleFocusInput={() => {
							handleFieldFocus('confirmPasswordFocus');
						}}
						classNameLabel="td-email-form__label"
						classNameInput="td-email-form__input"
						autoFocus={false}
					/>
				</div>
				<div className="td-email-form__button-wrapper d-flex justify-content-center">
					<Button
						disabled={!isValidForm()}
						type="submit"
						style={{
							background: 'var(--main-color)',
							borderRadius: '23.5px',
						}}
						className="w-50 m-auto"
						variant="primary"
						size="lg"
					>
						{intl.formatMessage({ id: 'page.body.profile.header.account.content.password.button.change' })}
					</Button>
				</div>
			</form>
		);
	};

	return (
		<NewModal
			type="default"
			show={showChange}
			onHide={() => setShowChange(false)}
			titleModal={<FormattedMessage id="page.body.profile.header.account.content.password.change" />}
			bodyModal={renderBodyModalChangePassword()}
		/>
	);
}
