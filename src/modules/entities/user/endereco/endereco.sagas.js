import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
import {
  enderecoAllFailure,
  enderecoAllSuccess,
  enderecoDeleteFailure,
  enderecoDeleteSuccess,
  enderecoFailure,
  enderecoSuccess,
  enderecoUpdateFailure,
  enderecoUpdateSuccess
} from './endereco.reducer';

function* getEndereco(api, action) {
  const { enderecoId } = action.payload;
  // make the call to the api
  const apiCall = call(api.getEndereco, enderecoId);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(enderecoSuccess(response.data));
  } else {
    yield put(enderecoFailure(response.data));
  }
}

function* getAllEnderecos(api, action) {
  const { options } = action;
  // make the call to the api
  const apiCall = call(api.getAllEnderecos, options);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(enderecoAllSuccess(response.data, response.headers));
  } else {
    yield put(enderecoAllFailure(response.data));
  }
}

function* getAllEnderecosByDadoPessoalId(api, action) {
  const { personalId, options } = action.payload;
  // make the call to the api
  const apiCall = call(api.getAllEnderecosByDadoPessoalId, personalId, options);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(enderecoAllSuccess(response.data, response.headers));
  } else {
    yield put(enderecoAllFailure(response.data));
  }
}

function* updateEndereco(api, action) {
  const { endereco } = action.payload;
  // make the call to the api
  const idIsNotNull = !(endereco.id === null || endereco.id === undefined);
  const apiCall = call(idIsNotNull ? api.updateEndereco : api.createEndereco, endereco);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(enderecoUpdateSuccess(response.data));
  } else {
    yield put(enderecoUpdateFailure(response.data));
  }
}

function* deleteEndereco(api, action) {
  const { enderecoId } = action.payload;
  // make the call to the api
  const apiCall = call(api.deleteEndereco, enderecoId);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(enderecoDeleteSuccess());
  } else {
    yield put(enderecoDeleteFailure(response.data));
  }
}

export default {
  getAllEnderecos,
  getAllEnderecosByDadoPessoalId,
  getEndereco,
  deleteEndereco,
  updateEndereco,
};
