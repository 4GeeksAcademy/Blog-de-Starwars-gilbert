export const initialState = {
  people: [],
  planets: [],
  vehicles: [],
  favorites: []
};

export const globalReducer = (state, action) => {
  if (action.type === "set_data") {
    return {
      ...state,
      [action.payload.type]: action.payload.data
    };
  }
  if (action.type === "toggle_fav") {
    const yaExiste = state.favorites.find(f => f.name === action.payload.name);
    if (yaExiste) {
      return {
        ...state,
        favorites: state.favorites.filter(f => f.name !== action.payload.name)
      };
    } else {
      return {
        ...state,
        favorites: [...state.favorites, action.payload]
      };
    }
  }
  return state;
};