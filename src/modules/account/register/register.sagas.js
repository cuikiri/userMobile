import { call, put } from 'redux-saga/effects';

import { registerFailure, registerSuccess } from './register.reducer';

// attempts to register
export function* register(api, action) {
  const user = action.payload;
  const response = yield call(api.register, { langKey: 'en', ...user });
  // success?
  if (response.ok) {
    console.log('Register - OK');
    yield put(registerSuccess());
  } else {
    console.log('Register - FAIL');
    yield put(registerFailure((response.data && response.data.title) || 'Registration failed'));
  }
}
