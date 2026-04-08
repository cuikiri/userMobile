import { createSlice } from '@reduxjs/toolkit';

/* ------------- Initial State ------------- */
const initialState = {
  error: null,
  fetching: false,
  success: false, // Adicionado para facilitar o redirecionamento na UI
};

const registerSlice = createSlice({
  name: 'register',
  initialState,
  reducers: {
    // Equivale ao registerRequest: ['user']
    registerRequest: (state, action) => {
      state.fetching = true;
      state.error = null;
      state.success = false;
    },
    // Equivale ao registerSuccess: []
    registerSuccess: (state) => {
      state.fetching = false;
      state.error = null;
      state.success = true;
    },
    // Equivale ao registerFailure: ['error']
    registerFailure: (state, action) => {
      state.fetching = false;
      state.error = action.payload.error || action.payload;
      state.success = false;
    },
    // Útil para limpar o estado ao sair da tela de cadastro no Expo
    registerReset: () => initialState,
  },
});

/* ------------- Export Actions & Reducer ------------- */

export const {
  registerRequest,
  registerSuccess,
  registerFailure,
  registerReset,
} = registerSlice.actions;

// Exportação para compatibilidade com Sagas (Watcher)
export const RegisterTypes = {
  REGISTER_REQUEST: registerRequest.type,
  REGISTER_SUCCESS: registerSuccess.type,
  REGISTER_FAILURE: registerFailure.type,
};

export default registerSlice.reducer;

/* ------------- Selectors ------------- */
export const selectRegisterLoading = (state) => state.register.fetching;
export const selectRegisterError = (state) => state.register.error;
export const selectRegisterSuccess = (state) => state.register.success;
