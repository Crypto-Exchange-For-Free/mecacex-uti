import { API, RequestOptions } from "api";
import { call, put } from "redux-saga/effects";
import { ourTeamProfileData, ourTeamProfileError } from "../action";
import { OurTeamProfileFetchAction } from "../types";
import { alertPush } from "modules";

const ourTeamProfileOptions: RequestOptions = {
	apiVersion: 'team',
};

export function* ourTeamProfileFetchSaga({type, payload}: OurTeamProfileFetchAction) {
    try {
        let data = yield call(API.get(ourTeamProfileOptions), `/detail/${payload.id}`);

        if (data.data) {
            data = data.data;

            yield put(ourTeamProfileData({
            memberInfo: {
                id: data.id,
                firstName: data.firstName,
                lastName: data.lastName,
                avatar: data.avatar,
                role: data.role,
                contacts: [
                    {
                        label: 'Phone',
                        content: data.phoneNumber
                    },
                    {
                        label: 'Email',
                        content: data.email
                    },
                    {
                        label: 'Website',
                        content: data.website
                    },
                ],
                sharing: data.sharing,
                description: data.description,
            },
            memberSocials: data.memberSocials.map((memberSocial) => {
                return {
                    id: memberSocial.socialId,
                    name: memberSocial.social.name,
                    link: memberSocial.link,
                }
            })
        }));
        } else {
            yield put(ourTeamProfileError());
            yield put(alertPush({
                type: 'error',
                code: data.msg,
                message: ['Error code'],
            }))
        }
    } catch(err) {
        yield put(ourTeamProfileError());
    }
}