import { OUR_TEAM_DATA, OUR_TEAM_ERROR, OUR_TEAM_FETCH, OUR_TEAM_PROFILE_DATA, OUR_TEAM_PROFILE_ERROR, OUR_TEAM_PROFILE_FETCH } from "./constants";
import { OurTeamDataAction, OurTeamErrorAction, OurTeamFetchAction, OurTeamProfileDataAction, OurTeamProfileErrorAction, OurTeamProfileFetchAction } from "./types";

export function ourTeamFetch(): OurTeamFetchAction {
    return {
        type: OUR_TEAM_FETCH,
    }
}

export function ourTeamData(payload: OurTeamDataAction['payload']): OurTeamDataAction {
    return {
        type: OUR_TEAM_DATA,
        payload
    }
}

export function ourTeamError(): OurTeamErrorAction {
    return {
        type: OUR_TEAM_ERROR,
    }
}

export function ourTeamProfileFetch(payload: OurTeamProfileFetchAction['payload']): OurTeamProfileFetchAction {
    return {
        type: OUR_TEAM_PROFILE_FETCH,
        payload
    }
}

export function ourTeamProfileData(payload: OurTeamProfileDataAction['payload']): OurTeamProfileDataAction {
    return {
        type: OUR_TEAM_PROFILE_DATA,
        payload
    }
}

export function ourTeamProfileError(): OurTeamProfileErrorAction {
    return {
        type: OUR_TEAM_PROFILE_ERROR,
    }
}