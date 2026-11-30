export const initialAppState = {
  data: null,
  requestParams: null,
  displayedRequest: null,
  loading: false,
  error: null,
  history: [],
  selectedHistoryId: null,
};

/**
 * Updates request status, saved history, and the displayed response.
 * @param {object} state - Current application state.
 * @param {object} action - Action describing the requested update.
 * @returns {object} Next application state.
 */
export function appReducer(state, action) {
  switch (action.type) {
    case 'request/started':
      return {
        ...state,
        requestParams: action.request,
        displayedRequest: action.request,
        data: null,
        loading: true,
        error: null,
        selectedHistoryId: null,
      };

    case 'request/completed':
    case 'request/failed': {
      const entry = {
        id: state.history.length + 1,
        request: state.requestParams,
        data: action.data ?? null,
        error: action.error ?? null,
      };

      return {
        ...state,
        data: entry.data,
        loading: false,
        error: entry.error,
        history: [entry, ...state.history],
        selectedHistoryId: entry.id,
      };
    }

    case 'request/invalid':
      return {
        ...state,
        data: null,
        loading: false,
        error: action.error,
        selectedHistoryId: null,
      };

    case 'history/selected': {
      if (state.loading) {
        return state;
      }

      const entry = state.history.find(
        (item) => item.id === action.id,
      );

      if (!entry) {
        return state;
      }

      return {
        ...state,
        displayedRequest: entry.request,
        data: entry.data,
        error: entry.error,
        selectedHistoryId: entry.id,
      };
    }

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}