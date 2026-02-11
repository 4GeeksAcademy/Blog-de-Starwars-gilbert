import React, { useReducer, createContext } from "react";
import { initialState, globalReducer } from "../store.js";

export const Context = createContext(null);

export const MainProvider = ({ children }) => {
  const [store, dispatch] = useReducer(globalReducer, initialState);

  return (
    <Context.Provider value={{ store, dispatch }}>
      {children}
    </Context.Provider>
  );
};