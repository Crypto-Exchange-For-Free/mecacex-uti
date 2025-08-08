import { RootState } from "modules";
import { OurTeamProfileState, OurTeamState } from "./types";

export const selectOurTeam = (state: RootState): OurTeamState => state.plugins.ourTeam.ourTeam;

export const selectOurTeamProfile = (state: RootState): OurTeamProfileState => state.plugins.ourTeam.ourTeamProfile;