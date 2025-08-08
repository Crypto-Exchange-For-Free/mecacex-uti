import { Button, Form, Image, Input } from 'antd';
import { isEmail } from 'helpers';
import {
    forgotPassword,
    GeetestCaptchaResponse,
    selectConfigs,
    selectForgotPasswordSuccess,
} from 'modules';
import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import backIcon from './assets/backIcon.svg';
import screenBackground from './assets/screenBackground.png';
const ForgotPasswordScreenBackground = {
    backgroundImage: `url(${screenBackground})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
};
import ReCAPTCHA, { ReCAPTCHAProps } from 'react-google-recaptcha';
import { GeetestCaptcha } from 'containers';
import { Modal } from 'react-bootstrap';
import { CloseModalIcon } from 'assets/icons/CloseModalIcon';
export const NewForgotPasswordScreen = () => {
    const history = useHistory();
    const configs = useSelector(selectConfigs);
    const dispatch = useDispatch();
    const [email, setEmail] = useState('');
    const intl = useIntl();
    const isSuccess = useSelector(selectForgotPasswordSuccess);
    const [isModalOpenNotificationModal, setIsModalOpenNotificationModal] = useState(false);
    const onCancelModal = () => {
        setIsModalOpenNotificationModal(false);
    };
    const canSubmit = (): boolean => {
        const { captcha_type } = configs;
        const { reCaptchaSuccess, geetestCaptchaSuccess } = captcha;
        if (captcha_type === 'recaptcha' && !reCaptchaSuccess) {
            return false;
        }
        if (captcha_type === 'geetest' && !geetestCaptchaSuccess) {
            return false;
        }
        return isEmail(email);
    };
    const [captcha, setCaptcha] = React.useState({
        shouldGeetestReset: false,
        // captcha_response:'',
        reCaptchaSuccess: false,
        geetestCaptchaSuccess: false,
    });

    const reCaptchaRef = React.useRef<any>(null);
    const geetestCaptchaRef = React.useRef<any>(null);
    const handleReCaptchaSuccess: ReCAPTCHAProps['onChange'] = value => {
        setCaptcha(prevCaptcha => ({
            ...prevCaptcha,
            captcha_response: value || '',
            reCaptchaSuccess: true,
        }));
    };
    React.useEffect(() => {
        if (email && isSuccess) {
            setIsModalOpenNotificationModal(true);
        }
    }, [isSuccess]);
    const handleGeetestCaptchaSuccess = (value: GeetestCaptchaResponse | undefined) => {
        setCaptcha(prevCaptcha => ({
            ...prevCaptcha,
            geetestCaptchaSuccess: true,
            // captcha_response: value
            shouldGeetestReset: false,
        }));
    };
    const onSubmit = () => {
        dispatch(forgotPassword({ email }));
    };
    const renderCaptcha = () => {
        const { shouldGeetestReset } = captcha;

        switch (configs.captcha_type) {
            case 'recaptcha':
                if (configs.captcha_id) {
                    return (
                        <div className='cr-sign-up-form__recaptcha'>
                            <ReCAPTCHA
                                ref={reCaptchaRef}
                                sitekey={configs.captcha_id}
                                onChange={handleReCaptchaSuccess}
                            />
                        </div>
                    );
                }
                return null;
            case 'geetest':
                return (
                    <GeetestCaptcha
                        ref={geetestCaptchaRef}
                        shouldCaptchaReset={shouldGeetestReset}
                        onSuccess={handleGeetestCaptchaSuccess}
                    />
                );
            default:
                return null;
        }
    };
    const renderForm = () => {
        return (
            <Form
                className='td-mobile-screen-forgot-password__body__form w-100'
                layout='vertical'
                onFinish={onSubmit}
            >
                <div className='td-mobile-screen-forgot-password__body__form__title'>
                    <div className='td-mobile-screen-forgot-password__body__form__title__icon'>
                        <svg
                            width='17'
                            height='18'
                            viewBox='0 0 17 18'
                            fill='none'
                            xmlns='http://www.w3.org/2000/svg'
                        >
                            <path
                                d='M7.5 11.5H9.16667V13.1667H7.5V11.5ZM7.5 4.83335H9.16667V9.83335H7.5V4.83335ZM8.325 0.666687C3.725 0.666687 0 4.40002 0 9.00002C0 13.6 3.725 17.3334 8.325 17.3334C12.9333 17.3334 16.6667 13.6 16.6667 9.00002C16.6667 4.40002 12.9333 0.666687 8.325 0.666687ZM8.33333 15.6667C4.65 15.6667 1.66667 12.6834 1.66667 9.00002C1.66667 5.31669 4.65 2.33335 8.33333 2.33335C12.0167 2.33335 15 5.31669 15 9.00002C15 12.6834 12.0167 15.6667 8.33333 15.6667Z'
                                fill='#A6A9AF'
                            />
                        </svg>
                    </div>
                    <div className='td-mobile-screen-forgot-password__body__form__title__desc'>
                        {intl.formatMessage({ id: 'page.mobile.forgotPassword.desc' })}
                    </div>
                </div>

                <Form.Item
                    className='td-mobile-screen-forgot-password__body__form__label'
                    label={intl.formatMessage({ id: 'page.forgotPassword.email' })}
                    name='email'
                    hasFeedback
                    help={email !== '' && !isEmail(email) ? 'Email invalid!' : undefined}
                    validateStatus={email === '' ? '' : isEmail(email) ? 'success' : 'error'}
                >
                    <Input
                        className='td-mobile-screen-forgot-password__body__form__label__input'
                        value={email || ''}
                        placeholder={intl.formatMessage({ id: 'page.forgotPassword.email' })}
                        onChange={e => setEmail(e.target.value)}
                    />
                </Form.Item>
                <Form.Item
                    style={{
                        minHeight: '7rem',
                    }}
                    className='w-100 d-flex justify-content-center'
                >
                    {renderCaptcha() || 'captcha'}
                </Form.Item>
                <Form.Item className='td-mobile-screen-forgot-password__body__form__submit'>
                    <Button
                        className='td-mobile-screen-forgot-password__body__form__submit__btn'
                        htmlType='submit'
                        type='primary'
                        disabled={!canSubmit()}
                    >
                        {intl.formatMessage({ id: 'page.mobile.forgotPassword.btn.next' })}
                    </Button>
                </Form.Item>
            </Form>
        );
    };

    return (
        <div style={ForgotPasswordScreenBackground} className='td-mobile-screen-forgot-password'>
            <div className='td-mobile-screen-forgot-password__header'>
                <Image
                    width={16}
                    height={16}
                    src={backIcon}
                    preview={false}
                    onClick={() => history.goBack()}
                />
                <p>{intl.formatMessage({ id: 'page.header.signIn.resetPassword.title' })}</p>
            </div>

            <div className='td-mobile-screen-forgot-password__body'>{renderForm()}</div>
            <Modal
                className='td-mobile-screen-forgot-password__modal'
                onHide={onCancelModal}
                show={isModalOpenNotificationModal}
                title='Verify your email address'
            >
                <div className='text-right'>
                    {' '}
                    <CloseModalIcon onClick={() => setIsModalOpenNotificationModal(false)} />
                </div>

                <h3>{intl.formatMessage({ id: 'notification.forgot.password.title' })} </h3>
                <p>{intl.formatMessage({ id: 'notification.forgot.password.description' })}</p>
                <Button
                    onClick={() => history.push('/login')}
                    className='td-mobile-screen-forgot-password__body__form__submit__btn'
                    htmlType='submit'
                    type='primary'
                >
                    {intl.formatMessage({ id: 'notification.forgot.password.btn.login' })}
                </Button>
            </Modal>
        </div>
    );
};
