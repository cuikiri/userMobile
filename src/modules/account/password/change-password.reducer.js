import { createSlice } from '@reduxjs/toolkit';

/* ------------- Initial State ------------- */
const initialState = {
  response: null,
  error: null,
  fetching: false,
};

const changePasswordSlice = createSlice({
  name: 'changePassword',
  initialState,
  reducers: {
    // Equivale ao changePasswordRequest: ['currentPassword', 'newPassword']
    changePasswordRequest: (state, action) => {
      state.fetching = true;
      state.error = null;
      state.response = null;
    },
    // Equivale ao changePasswordSuccess: ['response']
    changePasswordSuccess: (state, action) => {
      state.fetching = false;
      state.error = null;
      state.response = action.payload; // Sucesso!
    },
    // Equivale ao changePasswordFailure: ['error']
    changePasswordFailure: (state, action) => {
      state.fetching = false;
      state.error = action.payload.error;
    },
    // Opcional: Adicionar um reset para limpar mensagens de erro/sucesso na tela
    changePasswordReset: () => initialState,
  },
});

/* ------------- Export Actions & Reducer ------------- */

export const {
  changePasswordRequest,
  changePasswordSuccess,
  changePasswordFailure,
  changePasswordReset,
} = changePasswordSlice.actions;

// Exportação para compatibilidade com Sagas
export const ChangePasswordTypes = {
  CHANGE_PASSWORD_REQUEST: changePasswordRequest.type,
  CHANGE_PASSWORD_SUCCESS: changePasswordSuccess.type,
  CHANGE_PASSWORD_FAILURE: changePasswordFailure.type,
};

export default changePasswordSlice.reducer;

/* ------------- Selectors ------------- */
export const selectChangePasswordStatus = (state) => ({
  fetching: state.changePassword.fetching,
  error: state.changePassword.error,
  response: state.changePassword.response,
});
