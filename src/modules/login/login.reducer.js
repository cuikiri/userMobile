import { createSlice } from '@reduxjs/toolkit';

/* ------------- Initial State ------------- */
const initialState = {
  authToken: null,
  idToken: null,
  error: null,
  fetching: false,
  loading: false,
};

const loginSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    // Substitui loginRequest: ['username', 'password']
    loginRequest: (state, action) => {
      state.fetching = true;
      state.error = null;
    },
    // Substitui loginSuccess: ['authToken', 'idToken']
    loginSuccess: (state, action) => {
      const { authToken, idToken } = action.payload;
      state.fetching = false;
      state.error = null;
      state.authToken = authToken;
      state.idToken = idToken;
    },
    // Substitui loginFailure: ['error']
    loginFailure: (state, action) => {
      state.fetching = false;
      state.error = action.payload;
      state.authToken = null;
    },
    // Substitui loginLoad: []
    loginLoad: (state) => {
      state.loading = true;
    },
    // Substitui loginLoadSuccess: []
    loginLoadSuccess: (state) => {
      state.loading = false;
    },
    // Substitui logoutRequest: null
    logoutRequest: (state) => {
      // Normalmente apenas um gatilho para o Saga, mantém o estado
      return state;
    },
    // Substitui logoutSuccess: null
    logoutSuccess: () => initialState,
  },
});

/* ------------- Export Actions & Reducer ------------- */

export const {
  loginRequest,
  loginSuccess,
  loginFailure,
  loginLoad,
  loginLoadSuccess,
  logoutRequest,
  logoutSuccess,
} = loginSlice.actions;

// Para manter compatibilidade com seus tipos antigos (se necessário nos Sagas)
export const LoginTypes = {
  LOGIN_REQUEST: loginRequest.type,
  LOGIN_SUCCESS: loginSuccess.type,
  LOGIN_FAILURE: loginFailure.type,
  LOGIN_LOAD: loginLoad.type,
  LOGIN_LOAD_SUCCESS: loginLoadSuccess.type,
  LOGOUT_REQUEST: logoutRequest.type,
  LOGOUT_SUCCESS: logoutSuccess.type,
};

export default loginSlice.reducer;

/* ------------- Selectors ------------- */
export const selectIsLoggedIn = (state) => state.login.authToken !== null;
export const selectAuthToken = (state) => state.login.authToken;
