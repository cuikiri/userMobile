import { call, put } from 'redux-saga/effects';

import { callApi } from '../../../shared/sagas/call-api.saga';
import { changePasswordFailure, changePasswordSuccess } from './change-password.reducer';

// attempts to request a password change
export function* changePassword(api, action) {
  console.log('changePassword action -> ', action)
  const newPassword = action.payload.newPassword;
  const currentPassword = action.payload.currentPassword;
  const apiCall = call(api.changePassword, currentPassword, newPassword);
  const response = yield call(callApi, apiCall);
  // success?
  if (response.ok) {
    console.log('ChangePasswordRequest - OK');
    yield put(changePasswordSuccess());
  } else {
    console.log('ChangePassword - FAIL');
    yield put(changePasswordFailure((response.data && response.data.title) || 'Failed to change password'));
  }
}
