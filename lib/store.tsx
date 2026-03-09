'use client';

import React, { createContext, useContext, useReducer, useEffect, ReactNode } from 'react';
import { Animal, PetEvent } from './types';
import { mockAnimals, mockEvents } from './mock-data';

interface AppState {
  animals: Animal[];
  events: PetEvent[];
}

type Action =
  | { type: 'INIT'; payload: AppState }
  | { type: 'ADD_ANIMAL'; payload: Animal }
  | { type: 'MARK_FOUND'; payload: { id: string } }
  | { type: 'REGISTER_EVENT'; payload: { eventId: string } };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'INIT':
      return action.payload;
    case 'ADD_ANIMAL':
      return { ...state, animals: [action.payload, ...state.animals] };
    case 'MARK_FOUND':
      return {
        ...state,
        animals: state.animals.map((a) =>
          a.id === action.payload.id
            ? { ...a, stato: 'ritrovato' as const, dataRitrovamento: new Date().toISOString().split('T')[0] }
            : a
        ),
      };
    case 'REGISTER_EVENT':
      return {
        ...state,
        events: state.events.map((e) =>
          e.id === action.payload.eventId && e.iscritti < e.postiTotali
            ? { ...e, iscritti: e.iscritti + 1 }
            : e
        ),
      };
    default:
      return state;
  }
}

const defaultState: AppState = {
  animals: mockAnimals,
  events: mockEvents,
};

const StoreContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({
  state: defaultState,
  dispatch: () => { },
});

export function StoreProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, defaultState);
  const [initialized, setInitialized] = React.useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem('petfinder-state');
      if (saved) {
        const parsed = JSON.parse(saved);
        dispatch({ type: 'INIT', payload: parsed });
      }
    } catch {
      // Ignora errori di parsing
    }
    setInitialized(true);
  }, []);

  useEffect(() => {
    if (initialized) {
      localStorage.setItem('petfinder-state', JSON.stringify(state));
    }
  }, [state, initialized]);

  if (!initialized) {
    return null;
  }

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  return useContext(StoreContext);
}
