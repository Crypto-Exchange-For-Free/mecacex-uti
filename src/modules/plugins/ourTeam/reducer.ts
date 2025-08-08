import { OurTeam, OurTeamAction, OurTeamProfile } from "./types";
import { OUR_TEAM_DATA, OUR_TEAM_ERROR, OUR_TEAM_FETCH, OUR_TEAM_PROFILE_DATA, OUR_TEAM_PROFILE_ERROR, OUR_TEAM_PROFILE_FETCH } from "./constants";
import { OurTeamProfileAction, OurTeamProfileState, OurTeamState } from "./types";

const initOurTeamState: OurTeamState = {
    status: 'initial',
    loading: false,
    ourTeamList: []
}

const skeletonOurTeamList = Array.from({
    length: 6,
}).map((_ourTeam, index): OurTeam => {
    return {
        id: `${index}`,
        firstName: 'Hello',
        lastName: 'World',
        role: 'Tester',
        avatar: '',
    }
});

export function ourTeamReducer(state: OurTeamState = initOurTeamState, action: OurTeamAction): OurTeamState {
    switch(action.type) {
        case OUR_TEAM_FETCH:
            return {
                ...state,
                status: 'loading',
                loading: true,
            }

        case OUR_TEAM_DATA:
            return {
                ...state,
                status: 'success',
                loading: false,
                ourTeamList: action.payload,
            }

        case OUR_TEAM_ERROR:
            return {
                ...state,
                loading: false,
                status: 'failure',
                ourTeamList: skeletonOurTeamList
            }

        default:
            return state;
    }
}

const initOurTeamProfileState: OurTeamProfileState = {
    status: 'initial',
    loading: false,
    ourTeamProfile: {
        memberInfo: {
            id: '',
            firstName: '',
            lastName: '',
            avatar: '',
            role: '',
            contacts: [],
            sharing: '',
            description: '',
        },
        memberSocials: [],
    }
}

const skeletonOurTeamProfile: OurTeamProfile = {
    memberInfo: {
        id: '',
        firstName: '',
        lastName: '',
        avatar: '',
        role: '',
        contacts: [],
        sharing: '',
        description: '',
    },
    memberSocials: [],
}

export function ourTeamProfileReducer(state: OurTeamProfileState = initOurTeamProfileState, action: OurTeamProfileAction): OurTeamProfileState {
    switch (action.type) {
        case OUR_TEAM_PROFILE_FETCH:
            return {
                ...state,
                status: 'loading',
                loading: true,
            };

        case OUR_TEAM_PROFILE_DATA:
            return {
                ...state,
                status: 'success',
                loading: false,
                ourTeamProfile: action.payload,
            };

        case OUR_TEAM_PROFILE_ERROR:
            return {
                ...state,
                status: 'failure',
                loading: false,
                ourTeamProfile: skeletonOurTeamProfile
            };

        default:
            return state;
    }
}