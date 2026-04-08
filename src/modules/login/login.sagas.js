import { call, put, select } from 'redux-saga/effects';

import { accountRequest, accountReset } from '@/shared/reducers/account.reducer';
import { loginFailure, loginLoadSuccess, loginSuccess, logoutSuccess } from './login.reducer';

export const selectAuthToken = state => state.login.authToken;
// attempts to login
export function* login(api, action) {
  const authObj = {
    username: action.payload.username,
    password: action.payload.password,
    rememberMe: true,
  };
  const response = yield call(api.login, authObj);

  // success?
  if (response.ok) {
    yield call(api.setAuthToken, response.data.id_token);
    yield put(loginSuccess(response.data.id_token));
    yield put(accountRequest());
    yield put({ type: 'RELOGIN_OK' });
  } else {
    const errorMessage = !response.data
      ? 'Failed to reach backend API'
      : response.data && response.data.detail
        ? response.data.detail
        : 'Bad credentials';
    yield put(loginFailure(errorMessage));
  }
}
// attempts to logout
export function* logout(api) {
  console.log('logout');
  yield call(api.removeAuthToken);
  yield put(accountReset());
  yield put(accountRequest());
  yield put(logoutSuccess());
  yield put({ type: 'RELOGIN_ABORT' });
}

// loads the login
export function* loginLoad(api) {
  const authToken = yield select(selectAuthToken);
  // only set the token if we have it
  if (authToken) {
    console.log('authToken');
    yield call(api.setAuthToken, authToken);
  }
  console.log('oginLoadSuccess');
  yield put(loginLoadSuccess());
}
