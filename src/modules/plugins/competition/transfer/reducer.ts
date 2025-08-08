import {
  COMPETITION_AWARDS_TRANSFER_DATA,
  COMPETITION_AWARDS_TRANSFER_ERROR,
  COMPETITION_AWARDS_TRANSFER_FETCH,
  COMPETITION_AWARDS_TRANSFER_HISTORY_DATA,
  COMPETITION_AWARDS_TRANSFER_HISTORY_ERROR,
  COMPETITION_AWARDS_TRANSFER_HISTORY_FETCH,
} from "./constant";
import { CompetitionAwardTransferActions } from "./actions";
import { CompetitionAwardTransferHistory } from "./types";
export interface CompetitionAwardTransferState {
  loading: boolean;
  error: boolean;
  payload: string | null;
  history: CompetitionAwardTransferHistory[];
  historyLoading: boolean;
}

const initialState: CompetitionAwardTransferState = {
  loading: false,
  error: false,
  payload: null,
  history: [],
  historyLoading: false,
};

const competitionAwardTransferReducer = (
  state = initialState,
  action: CompetitionAwardTransferActions
): CompetitionAwardTransferState => {
  switch (action.type) {
    case COMPETITION_AWARDS_TRANSFER_FETCH:
      return {
        ...state,
        loading: true,
        error: false,
        payload: action.payload,
      };

    case COMPETITION_AWARDS_TRANSFER_DATA:
      return {
        ...state,
        loading: false,
        error: false,
      };

    case COMPETITION_AWARDS_TRANSFER_ERROR:
      return {
        ...state,
        loading: false,
        error: true,
      };

    case COMPETITION_AWARDS_TRANSFER_HISTORY_FETCH:
      return {
        ...state,
        error: false,
        historyLoading: true,
      };

    case COMPETITION_AWARDS_TRANSFER_HISTORY_DATA:
      return {
        ...state,
        error: false,
        history: action.payload,
        historyLoading: false,
      };

    case COMPETITION_AWARDS_TRANSFER_HISTORY_ERROR:
      return {
        ...state,
        historyLoading: false,
        error: true,
      };

    default:
      return state;
  }
};

export default competitionAwardTransferReducer;
