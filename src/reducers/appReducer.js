export const initialAppState = {
  data: null,
  requestParams: null,
  loading: false,
  error: null,
};

/**
 * Updates application state for each request lifecycle action.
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
        data: null,
        loading: true,
        error: null,
      };

    case 'request/completed':
      return {
        ...state,
        data: action.data,
        loading: false,
        error: action.error,
      };

    case 'request/invalid':
    case 'request/failed':
      return {
        ...state,
        data: null,
        loading: false,
        error: action.error,
      };

    default:
      throw new Error(`Unknown action: ${action.type}`);
  }
}