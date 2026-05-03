import { createContext, useContext, useReducer } from 'react';

const initialState = {
  mode: 'standard',         // 'beginner' | 'standard' | 'expert'
  language: 'en',           // 'en' | 'ta' | 'hi' | 'te' | 'kn' | 'ml' | 'bn' | 'mr'
  country: 'india',         // 'india' | 'usa' | 'uk'
  prefilledMessage: '',     // passes message between pages
  completedSteps: [],       // array of completed step IDs
  currentStep: 0,           // active step in StepsPage
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_MODE':      return { ...state, mode: action.payload };
    case 'SET_LANGUAGE':  return { ...state, language: action.payload };
    case 'SET_COUNTRY':   return { ...state, country: action.payload };
    case 'SET_PREFILLED': return { ...state, prefilledMessage: action.payload };
    case 'COMPLETE_STEP': return { ...state, completedSteps: [...state.completedSteps, action.payload] };
    case 'SET_STEP':      return { ...state, currentStep: action.payload };
    default:              return state;
  }
};

const AppContext = createContext(null);

export const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
