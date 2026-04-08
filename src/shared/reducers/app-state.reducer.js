import { createSlice } from '@reduxjs/toolkit';

/* ------------- Initial State ------------- */
const initialState = {
  rehydrationComplete: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    // Substitui setRehydrationComplete
    setRehydrationComplete: (state) => {
      // Com RTK/Immer, apenas alteramos a propriedade diretamente
      state.rehydrationComplete = true;
    },
  },
});

/* ------------- Export Actions & Reducer ------------- */

// Isso gera automaticamente a Action Type 'app/setRehydrationComplete'
export const { setRehydrationComplete } = appSlice.actions;

export default appSlice.reducer;
