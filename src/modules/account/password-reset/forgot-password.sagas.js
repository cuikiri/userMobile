import { call, put } from 'redux-saga/effects';

import { forgotPasswordFailure, forgotPasswordSuccess } from './forgot-password.reducer';

// attempts to request a password reset
export function* forgotPassword(api, action) {
  const email = action.payload;
  const response = yield call(api.forgotPassword, email);
  // success?
  if (response.ok) {
    console.log('ForgotPasswordRequest - OK');
    yield put(forgotPasswordSuccess(response.data));
  } else {
    console.log('ForgotPassword - FAIL');
    yield put(
      forgotPasswordFailure((response.data && response.data.title) || 'Something when wrong resetting your password'),
    );
  }
}
