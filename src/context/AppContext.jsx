import { createContext, useContext, useReducer } from 'react';

const initialState = {
  activeWorkspace: 'charles_wams_personal',
  activeView: 'home',
  activeToolMode: 'director',
  userTier: 'advanced',
  availableCredits: 11984,
  activeJobs: [],
  mediaLibrary: [],
};

function reducer(state, action) {
  switch (action.type) {
    case 'SET_VIEW':
      return { ...state, activeView: action.payload };

    case 'SET_TOOL_MODE':
      return { ...state, activeToolMode: action.payload };

    case 'DEDUCT_CREDITS': {
      const next = state.availableCredits - action.payload;
      if (next < 0) return state;
      return { ...state, availableCredits: next };
    }

    case 'QUEUE_JOB':
      return { ...state, activeJobs: [...state.activeJobs, action.payload] };

    case 'UPDATE_JOB':
      return {
        ...state,
        activeJobs: state.activeJobs
          .map(job => job.id === action.payload.id ? { ...job, ...action.payload } : job)
          .filter(job => job.status !== 'completed'),
      };

    case 'ADD_TO_LIBRARY':
      return { ...state, mediaLibrary: [action.payload, ...state.mediaLibrary] };

    default:
      return state;
  }
}

export const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppState must be used within AppProvider');
  return ctx;
}
