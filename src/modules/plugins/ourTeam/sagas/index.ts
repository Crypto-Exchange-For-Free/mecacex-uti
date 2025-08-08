import { takeLatest } from "redux-saga/effects";
import { OUR_TEAM_FETCH, OUR_TEAM_PROFILE_FETCH } from "../constants";
import { ourTeamFetchSaga } from "./ourTeamFetchSaga";
import { ourTeamProfileFetchSaga } from "./ourTeamProfileFetchSaga";

export function* rootOurTeamSaga() {
    yield takeLatest(OUR_TEAM_PROFILE_FETCH, ourTeamProfileFetchSaga);
    yield takeLatest(OUR_TEAM_FETCH, ourTeamFetchSaga);
}