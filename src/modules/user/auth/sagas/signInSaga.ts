import { call, put } from 'redux-saga/effects';
import { API, RequestOptions } from '../../../../api';
import { alertPush } from '../../../public/alert';
import { changeLanguage } from '../../../public/i18n';
import { userData } from '../../profile';
import { signInError, SignInFetch, signInRequire2FA, signUpRequireVerification } from '../actions';
import { modalPush } from '../../../public/modal';
const sessionsConfig: RequestOptions = {
    apiVersion: 'barong',
};

export function* signInSaga(action: SignInFetch) {
    try {
        const user = yield call(API.post(sessionsConfig), '/identity/sessions', action.payload);
        if (user.data && JSON.parse(user.data).language) {
            yield put(changeLanguage(JSON.parse(user.data).language));
        }
        yield put(userData({ user }));

        if (user.state === 'pending') {
            yield put(signUpRequireVerification({ requireVerification: true }));
        } else {
            localStorage.setItem('csrfToken', user.csrf_token);
            yield put(signInRequire2FA({ require2fa: user.otp }));
        }
    } catch (error) {
        switch (error.code) {
            case 401:
                if (error.message.indexOf('identity.session.missing_otp') > -1) {
                    yield put(signInRequire2FA({ require2fa: true }));
                    return;
                }

                if (error.message.indexOf('identity.session.invalid_params') > -1) {
                    yield put(
                        alertPush({
                            message: Array.isArray(error?.message)
                                ? error?.message
                                : [error?.message],
                            code: error?.code,
                            type: 'error',
                        }),
                    );
                }
                if (error.message.indexOf('identity.session.banned') > -1) {
                    yield put(
                        modalPush({
                            type: 'warning',
                            message: 'page.login.warning.banned',
                        }),
                    );
                }
                break;
            default:
                yield put(signInError(error));
                yield put(
                    alertPush({
                        message: Array.isArray(error?.message) ? error?.message : [error?.message],
                        code: error?.code,
                        type: 'error',
                    }),
                );
        }
    }
}
