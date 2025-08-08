import { OUR_TEAM_DATA, OUR_TEAM_ERROR, OUR_TEAM_FETCH, OUR_TEAM_PROFILE_DATA, OUR_TEAM_PROFILE_ERROR, OUR_TEAM_PROFILE_FETCH } from "./constants";

type Status = 'initial' | 'loading' | 'success' | 'failure';

export interface OurTeam {
    id: string;
    avatar: string,
    firstName: string,
    lastName: string,
    role: string,
}

export interface OurTeamState {
    status: Status
    loading: boolean
    ourTeamList: OurTeam[];
}

export interface OurTeamFetchAction {
    type: typeof OUR_TEAM_FETCH
}

export interface OurTeamDataAction {
    type: typeof OUR_TEAM_DATA
    payload: OurTeam[]
}

export interface OurTeamErrorAction {
    type: typeof OUR_TEAM_ERROR
}

export type OurTeamAction = OurTeamFetchAction | OurTeamDataAction | OurTeamErrorAction ;

export interface Contact {
    label: string,
    content: string,
}

export interface MemberInfo {
    id: string
    firstName: string
    lastName: string
    avatar: string
    role: string
    contacts: Contact[]
    sharing: string,
    description: string
}

export interface MemberSocial {
    id: string
    link: string
    name: string
}

export interface OurTeamProfile {
    memberInfo: MemberInfo
    memberSocials: MemberSocial[]
}

export interface OurTeamProfileState {
    status: Status
    loading: boolean
    ourTeamProfile: OurTeamProfile
}

export interface OurTeamProfileFetchActionPayload {
    id: string
}

export interface OurTeamProfileFetchAction {
    type: typeof OUR_TEAM_PROFILE_FETCH
    payload: OurTeamProfileFetchActionPayload
}

export interface OurTeamProfileDataAction {
    type: typeof OUR_TEAM_PROFILE_DATA
    payload: OurTeamProfile
}

export interface OurTeamProfileErrorAction {
    type: typeof OUR_TEAM_PROFILE_ERROR
}

export type OurTeamProfileAction = OurTeamProfileFetchAction | OurTeamProfileDataAction | OurTeamProfileErrorAction;
