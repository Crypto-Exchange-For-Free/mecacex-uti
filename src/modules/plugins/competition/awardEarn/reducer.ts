import { CompetitionAwardEarnActions } from "./actions";
import { COMPETITION_AWARDS_EARN_DATA, COMPETITION_AWARDS_EARN_ERROR, COMPETITION_AWARDS_EARN_FETCH } from "./constants";
import { CompetitionAwardEarnState } from "./types";

const initialCompetitionAwardEarnState: CompetitionAwardEarnState = {
	payload: [],
	loading: false,
};

export const competitionAwardEarnReducer = (state = initialCompetitionAwardEarnState, action: CompetitionAwardEarnActions) => {
	switch (action.type) {
		case COMPETITION_AWARDS_EARN_FETCH:{
			return {
				...state,
				loading: true,
				error: undefined,
			};
		}
			
		case COMPETITION_AWARDS_EARN_DATA:
			const data = action.payload;
			return {
				...state,
				payload: data,
				loading: false,
				error: undefined,
			};
		case COMPETITION_AWARDS_EARN_ERROR:
				return {
					...state,
					loading: false,
				};
		default:
			return state;
	}
};
