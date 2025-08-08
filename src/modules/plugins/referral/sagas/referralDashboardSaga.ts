import { call, put } from 'redux-saga/effects';
import { API } from 'api';
import { getCsrfToken } from 'helpers/getCsrfToken';
import { createOptionReferral } from '../configs/opinionApi';
import { referralDashboardData, ReferralDashboardFetch } from '../actions';

export function* referralDashboardSaga(action: ReferralDashboardFetch) {
	try {
		const searchParams = new URLSearchParams(window.location.search);
		const uid = searchParams.get('uid');
		let dashboard = yield call(
			API.get(createOptionReferral(getCsrfToken())),
			`/user/referral-dashboard${uid ? `?uid=${uid}` : ''}`,
		);
		yield put(referralDashboardData(dashboard));
	} catch (error) {
		console.log('err', error);
	}
}
