import { Empty, Switch } from 'antd';
import Item from 'antd/lib/list/Item';
import classnames from 'classnames';
import { CustomInput, NewCopyableTextField, NewModal } from 'components';
import { OTPInput } from 'components/OTPInput';
import { localeDate } from 'helpers';
import {
	alertPush,
	apiKeyCreateFetch,
	ApiKeyCreateFetch,
	ApiKeyDataInterface,
	apiKeyDeleteFetch,
	ApiKeyDeleteFetch,
	apiKeys2FAModal,
	ApiKeys2FAModal,
	apiKeysFetch,
	ApiKeyUpdateFetch,
	apiKeyUpdateFetch,
	selectUserInfo,
} from 'modules';
import { selectApiKeys, selectApiKeysModal } from 'modules/user/apiKeys/selectors';
import * as React from 'react';
import { Button } from 'react-bootstrap';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import appRouter from 'routes/AppRoute';
import { capitalize } from 'lodash';
import { TrashbinIcon, CreateIcon } from 'mobile/assets/icons';

// tslint:disable-next-line: no-empty-interface
interface ProfileApiKeysProps {}

export const ProfileApiKeysMobileScreen: React.FC<ProfileApiKeysProps> = () => {
	const intl = useIntl();
	const dispatch = useDispatch();
	const user = useSelector(selectUserInfo);

	const [otpCode, setOtpCode] = React.useState('');
	const [codeFocused, setCodeFocused] = React.useState(false);
	const apiKeys = useSelector(selectApiKeys);
	const modal = useSelector(selectApiKeysModal);

	const modalType = modal.action === 'createSuccess' ? 'default' : 'security';

	React.useEffect(() => {
		dispatch(apiKeysFetch());
	}, [dispatch]);

	const translate = (id: string) => {
		return intl.formatMessage({ id });
	};
	const getTableHeaders = () => {
		return [
			translate('page.body.profile.apiKeys.table.header.kid'),
			translate('page.body.profile.apiKeys.table.header.algorithm'),
			translate('page.body.profile.apiKeys.table.header.state'),
			translate('page.body.profile.apiKeys.table.header.status'),
			translate('page.body.profile.apiKeys.table.header.created'),
			translate('page.body.profile.apiKeys.table.header.updated'),
			translate('page.body.profile.apiKeys.table.header.action'),
		];
	};

	const onChangeSwitch = (apiKey: ApiKeyDataInterface) => {
		const payload: ApiKeys2FAModal['payload'] = { active: true, action: 'updateKey', apiKey };
		dispatch(apiKeys2FAModal(payload));
	};

	const handleDeleteKeyClick = (apiKey: ApiKeyDataInterface) => {
		const payload: ApiKeys2FAModal['payload'] = { active: true, action: 'deleteKey', apiKey };
		dispatch(apiKeys2FAModal(payload));
	};

	const getTableData = () => {
		return apiKeys.map(item => {
			return {
				kid: item.kid,
				algorithm: item.algorithm,
				state: item.state,
				onSwitchState: () => onChangeSwitch(item),
				updatedAt: localeDate(item.updated_at, 'fullDate'),
				onDelete: () => handleDeleteKeyClick(item),
			}
		});
	};

	const handleCreateKey = () => {
		const payload: ApiKeyCreateFetch['payload'] = { totp_code: otpCode };
		dispatch(apiKeyCreateFetch(payload));
		setOtpCode('');
	};

	const handleCreateSuccess = () => {
		const payload: ApiKeys2FAModal['payload'] = { active: false };
		dispatch(apiKeys2FAModal(payload));
	};

	const handleUpdateKey = () => {
		const apiKey: ApiKeyDataInterface = { ...modal.apiKey } as any;
		apiKey.state = apiKey.state === 'active' ? 'disabled' : 'active';
		const payload: ApiKeyUpdateFetch['payload'] = { totp_code: otpCode, apiKey: apiKey };
		dispatch(apiKeyUpdateFetch(payload));
		setOtpCode('');
	};

	const copy = (id: string) => {
		const copyText: HTMLInputElement | null = document.querySelector(`#${id}`);

		if (copyText) {
			copyText.select();

			document.execCommand('copy');
			(window.getSelection() as any).removeAllRanges(); // tslint:disable-line
		}
	};

	const handleCopy = (id: string, type: string) => {
		copy(id);
		dispatch(alertPush({ message: [`success.api_keys.copied.${type}`], type: 'success' }));
	};

	const handleDeleteKey = () => {
		const payload: ApiKeyDeleteFetch['payload'] = {
			kid: (modal.apiKey && modal.apiKey.kid) || '',
			totp_code: otpCode,
		};
		dispatch(apiKeyDeleteFetch(payload));
		setOtpCode('');
	};

	const handleOtpCodeChange = (value: string) => {
		setOtpCode(value);
	};

	const handleChangeFocusField = () => {
		setCodeFocused(prev => !prev);
	};

	const renderOnClick = () => {
		switch (modal.action) {
			case 'createKey':
				handleCreateKey();
				break;
			case 'createSuccess':
				handleCreateSuccess();
				break;
			case 'updateKey':
				handleUpdateKey();
				break;
			case 'deleteKey':
				handleDeleteKey();
				break;
			default:
				break;
		}
	};

	const handleEnterPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (event.key === 'Enter') {
			event.preventDefault();
			renderOnClick();
		}
	};

	const renderModalBody = () => {
		/* const secret = (modal && modal.apiKey) ? modal.apiKey.secret : ''; */

		const emailGroupClass = classnames('td-email-form__group', {
			'td-email-form__group--focused': codeFocused,
		});
		let body: JSX.Element | null = null;
		let button: JSX.Element | null = null;
		const isDisabled = !otpCode.match(/.{6}/g);

		if (!user.otp) {
			button = (
				<Button
					style={{
						background: 'var(--main-color)',
						borderRadius: '23.5px',
					}}
					block={true}
					onClick={() => appRouter.redirectToEnable2Fa(false)}
					size="lg"
					variant="primary"
				>
					{translate('page.body.profile.apiKeys.modal.activate2fa.button')}
				</Button>
			);
			body = (
				<div className="td-email-form">
					<div className='two-factor-form_text '>
						<h4>{translate('page.body.profile.apiKeys.modal.activate2fa.title')}</h4>
						<p>{translate('page.body.profile.apiKeys.modal.activate2fa.note')}</p>
					</div>
					<div className="td-email-form__button-wrapper">{button}</div>
				</div>
			);
			return <React.Fragment>{body}</React.Fragment>;
		}

		switch (modal.action) {
			case 'createKey':
				button = (
					<Button
						style={{
							background: 'var(--main-color)',
							borderRadius: '23.5px',
						}}
						block={true}
						onClick={handleCreateKey}
						disabled={isDisabled}
						size="lg"
						variant="primary"
					>
						{translate('page.body.profile.apiKeys.modal.btn.create')}
					</Button>
				);
				break;
			case 'createSuccess':
				button = (
					<Button
						style={{
							background: 'var(--main-color)',
							borderRadius: '23.5px',
						}}
						block={true}
						onClick={handleCreateSuccess}
						size="lg"
						variant="primary"
					>
						{translate('page.body.profile.apiKeys.modal.btn.create')}
					</Button>
				);
				body = (
					<div className="td-success-create td-success-create-mobile">
						<div className="td-copyable-text__section">
							<fieldset onClick={() => handleCopy('access-key-id', 'access')}>
								<NewCopyableTextField
									className="td-copyable-text-field__input"
									fieldId={'access-key-id'}
									value={(modal.apiKey && modal.apiKey.kid) || ''}
									copyButtonText={translate('page.body.profile.content.copyLink')}
									label={translate('page.body.profile.apiKeys.modal.access_key')}
								/>
							</fieldset>
						</div>
						<div className="secret-section">
							<p className="secret-warning">
								<span className="secret-sign">&#9888; </span>
								<span>{translate('page.body.profile.apiKeys.modal.secret_key')}</span>
								<br />
								{translate('page.body.profile.apiKeys.modal.secret_key_info')}
								<span> {translate('page.body.profile.apiKeys.modal.secret_key_store')}</span>
							</p>
						</div>
						<div className="td-copyable-text__section">
							<fieldset onClick={() => handleCopy('secret-key-id', 'secret')}>
								<NewCopyableTextField
									className="td-copyable-text-field__input"
									fieldId={'secret_key-id'}
									value={(modal.apiKey && modal.apiKey.secret) || ''}
									copyButtonText={translate('page.body.profile.content.copyLink')}
									label={translate('page.body.profile.apiKeys.modal.secret_key')}
								/>
							</fieldset>
						</div>
						<p className="note-section">
							<span>{translate('page.body.profile.apiKeys.modal.note')} </span>
							<br />
							{translate('page.body.profile.apiKeys.modal.note_content')}
						</p>
						<div className="button-confirmation">{button}</div>
					</div>
				);
				break;
			case 'updateKey':
				button = (
					<Button
						style={{
							background: 'var(--main-color)',
							borderRadius: '23.5px',
						}}
						block={true}
						onClick={handleUpdateKey}
						disabled={isDisabled}
						size="lg"
						variant="primary"
					>
						{modal.apiKey && modal.apiKey.state === 'active'
							? translate('page.body.profile.apiKeys.modal.btn.disabled')
							: translate('page.body.profile.apiKeys.modal.btn.activate')}
					</Button>
				);
				break;
			case 'deleteKey':
				button = (
					<Button
						style={{
							background: 'var(--main-color)',
							borderRadius: '23.5px',
						}}
						block={true}
						onClick={handleDeleteKey}
						disabled={isDisabled}
						size="lg"
						variant="primary"
					>
						{translate('page.body.profile.apiKeys.modal.btn.delete')}
					</Button>
				);
				break;
			default:
				break;
		}
		body = !body ? (
			<div className="td-email-form">
				<div className='two-factor-form_text '>
					<h4>{intl.formatMessage({ id: 'page.password2fa' })}</h4>
					<p>{intl.formatMessage({ id: 'page.password2fa.message' })}</p>
				</div>
				<div className={emailGroupClass}>
					{/* <CustomInput
						type="number"
						label={translate('page.body.profile.apiKeys.modal.label')}
						placeholder={translate('page.body.profile.apiKeys.modal.placeholder')}
						defaultLabel="2FA code"
						handleChangeInput={handleOtpCodeChange}
						inputValue={otpCode || ''}
						handleFocusInput={handleChangeFocusField}
						classNameLabel="td-email-form__label"
						classNameInput="td-email-form__input"
						autoFocus={true}
						onKeyPress={handleEnterPress}
					/> */}
					<div className="td-email-form__input">
						<OTPInput handleChangeInput={handleOtpCodeChange} />
					</div>
				</div>
				<div className="td-email-form__button-wrapper">{button}</div>
			</div>
		) : (
			body
		);

		return <React.Fragment>{body}</React.Fragment>;
		// return <NewModal
		// 	type={modalType}
		// 	show={modal.active}
		// />
	};

	const handleHide2FAModal = () => {
		const payload: ApiKeys2FAModal['payload'] = { active: false };
		dispatch(apiKeys2FAModal(payload));
		setOtpCode('');
	};

	const renderModalHeader = () => {
		return modal.action === 'createSuccess'
			? translate('page.body.profile.apiKeys.modal.created_header')
			: translate('page.body.profile.apiKeys.modal.header');
	};

	const handleCreateKeyClick = () => {
		const payload: ApiKeys2FAModal['payload'] = { active: true, action: 'createKey' };
		dispatch(apiKeys2FAModal(payload));
	};
	const isPermissionCreate = () => {
		return user.role === 'admin' || user.role === 'superadmin' || user.role === 'trader' || user.role === 'member';
	};
	return (
		<div className="td-pg-profile--bg td-pg-profile--radius td-pg-profile__content__item td-pg-profile__list-api-key pg-mobile-profile-api-keys-screen">
			<div className="td-pg-profile__content__item__header">
				<div className="td-pg-profile__content__item__header__title">
					{intl.formatMessage({ id: 'page.profile.apiKeys.title.myApi' })}
				</div>
				<div className="td-pg-profile__content__item__header__action">
					{isPermissionCreate() && (
						<button
							style={{ backgroundColor: 'var(--main-color)' }}
							type="button"
							className="td-pg-profile--radius btn btn-success"
							onClick={handleCreateKeyClick}
						>
							<CreateIcon />
							<span>{intl.formatMessage({ id: 'page.profile.apiKeys.title.create' })}</span>
						</button>
					)}
				</div>
			</div>
			<div className="td-pg-profile__content__item__content">
				<div className="td-pg-profile__inner">
					<div className="td-pg-profile--color--second td-pg-profile__list-api-key__table">
						{getTableData().map((record) => (
							<div className='td-pg-profile__list-api-key__table__item' key={record.kid}>
								<div className="td-pg-profile__list-api-key__table__item__content">
									<div className="td-pg-profile__list-api-key__table__item__content__kid">{record.kid}</div>
									<div className="td-pg-profile__list-api-key__table__item__content__info">
										<div className="td-pg-profile__list-api-key__table__item__content__info__algorithm">
											{record.algorithm}
										</div>
										{'|'}
										<div className="td-pg-profile__list-api-key__table__item__content__info__updated-at">
											{translate('page.profile.apiKeys.item.updatedAt')} {record.updatedAt}
										</div>
									</div>
								</div>
								<div
									className="td-pg-profile__list-api-key__table__item__status"
									onClick={record.onSwitchState}
									style={{
										backgroundColor: record.state === 'active' ? 'rgba(var(--rgb-yellow), 0.1)' : 'rgba(var(--rgb-system-red), 0.1)',
										color: record.state === 'active' ? 'var(--main-color)' : 'var(--system-red)',
									}}
								>{capitalize(record.state)}</div>
								<div
									className="td-pg-profile__list-api-key__table__item__delete"
									onClick={record.onDelete}
								>
									<TrashbinIcon />
								</div>
							</div>
						))}
					</div>
					{!apiKeys.length && <Empty className="pt-3 pb-3" />}
					<NewModal
						type={modalType}
						show={modal.active}
						onHide={handleHide2FAModal}
						titleModal={renderModalHeader()}
						bodyModal={renderModalBody()}
					/>
				</div>
			</div>
		</div>
	);
};