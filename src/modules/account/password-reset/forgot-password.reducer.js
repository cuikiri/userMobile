import { createSlice } from '@reduxjs/toolkit';

/* ------------- Initial State ------------- */
const initialState = {
  response: null,
  error: null,
  fetching: false,
};

const forgotPasswordSlice = createSlice({
  name: 'forgotPassword',
  initialState,
  reducers: {
    // Equivale ao forgotPasswordRequest: ['email']
    forgotPasswordRequest: (state, action) => {
      state.fetching = true;
      state.error = null;
    },
    // Equivale ao forgotPasswordSuccess: ['response']
    forgotPasswordSuccess: (state, action) => {
      state.fetching = false;
      state.error = null;
      state.response = action.payload; // Geralmente uma mensagem de "E-mail enviado"
    },
    // Equivale ao forgotPasswordFailure: ['error']
    forgotPasswordFailure: (state, action) => {
      state.fetching = false;
      state.error = action.payload.error;
    },
    // Útil para limpar a tela após fechar o modal de recuperação
    forgotPasswordReset: () => initialState,
  },
});

/* ------------- Export Actions & Reducer ------------- */

export const {
  forgotPasswordRequest,
  forgotPasswordSuccess,
  forgotPasswordFailure,
  forgotPasswordReset,
} = forgotPasswordSlice.actions;

// Exportação de tipos para o Saga
export const ForgotPasswordTypes = {
  FORGOT_PASSWORD_REQUEST: forgotPasswordRequest.type,
  FORGOT_PASSWORD_SUCCESS: forgotPasswordSuccess.type,
  FORGOT_PASSWORD_FAILURE: forgotPasswordFailure.type,
};

export default forgotPasswordSlice.reducer;

/* ------------- Selectors ------------- */
export const selectForgotPasswordLoading = (state) => state.forgotPassword.fetching;
export const selectForgotPasswordError = (state) => state.forgotPassword.error;
