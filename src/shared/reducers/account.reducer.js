import { createSlice } from '@reduxjs/toolkit';
import { router } from 'expo-router';

const initialState = {
  account: null,
  error: null,
  fetching: false,
  updating: false,
};

const accountSlice = createSlice({
  name: 'account',
  initialState,
  reducers: {
    // Substitui accountRequest
    accountRequest: (state) => {
      state.fetching = true;
    },
    // Substitui accountSuccess
    accountSuccess: (state, action) => {
      state.fetching = false;
      state.error = null;
      state.account = action.payload;
      router.replace('/(drawer)');
    },
    // Substitui accountFailure
    accountFailure: (state, action) => {
      state.fetching = false;
      state.updating = false;
      state.account = null;
      state.error = action.payload.error;
    },
    // Substitui accountUpdateRequest
    accountUpdateRequest: (state) => {
      state.updating = true;
    },
    // Substitui accountUpdateSuccess
    accountUpdateSuccess: (state) => {
      state.updating = false;
      state.error = null;
    },
    // Substitui accountUpdateFailure
    accountUpdateFailure: (state, action) => {
      state.updating = false;
      state.error = action.payload.error;
    },
    // Substitui accountReset
    accountReset: () => initialState,
  },
});

// Exporta as Actions (Creators)
export const { 
  accountRequest, 
  accountSuccess, 
  accountFailure, 
  accountUpdateRequest, 
  accountUpdateSuccess, 
  accountUpdateFailure, 
  accountReset 
} = accountSlice.actions;
// Para manter compatibilidade com seus tipos antigos (se necessário nos Sagas)
export const AccountTypes = {
  ACCOUNT_REQUEST: accountRequest.type,
  ACCOUNT_SUCCESS: accountSuccess.type,
  ACCOUNT_FAILURE: accountFailure.type,
  ACCOUNT_UPDATE_REQUEST: accountUpdateRequest.type,
  ACCOUNT_UPDATE_SUCCESS: accountUpdateSuccess.type,
  ACCOUNT_UPDATE_FAILURE: accountUpdateFailure.type,
  ACCOUNT_RESET:accountReset.type,
}

// Exporta o Reducer
export default accountSlice.reducer;

/* ------------- Selectors ------------- */
export const isLoggedIn = (state) => state.account.account !== null;
export const getLogin = (state) => state.account.account !== null ? state.account.account.login : 'anonymoususer';
