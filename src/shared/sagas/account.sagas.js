import { call, put } from 'redux-saga/effects';

import { accountFailure, accountSuccess, accountUpdateFailure, accountUpdateSuccess } from '../reducers/account.reducer';
import { callApi } from './call-api.saga';

// attempts to account
export function* getAccount(api) {
  const response = yield call(api.getAccount);

  // success?
  if (response.ok && response.headers['content-type']?.indexOf('json') !== -1) {
    console.log('Account - OK');
    yield put(accountSuccess(response.data));
  } else {
    console.log('Account - FAIL');
    yield put(accountFailure((response.data && response.data.detail) || 'Failed to get account'));
  }
}

// attempts to update account settings
export function* updateAccount(api, action) {
  const account = action.payload;
  console.log('updateAccount action.payload -> ', action.payload);
  console.log('updateAccount account -> ', account);
  const apiCall = call(api.updateAccount, account);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    console.log('AccountUpdate - OK');
    yield put(accountUpdateSuccess());
  } else {
    console.log('AccountUpdate - FAIL');
    yield put(accountUpdateFailure((response.data && response.data.detail) || 'Failed to update account'));
  }
}
