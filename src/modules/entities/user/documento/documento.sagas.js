import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
import {
  documentoAllFailure,
  documentoAllSuccess,
  documentoDeleteFailure,
  documentoDeleteSuccess,
  documentoFailure,
  documentoSuccess,
  documentoUpdateFailure,
  documentoUpdateSuccess
} from './documento.reducer';

function* getDocumento(api, action) {
  const documentoId = action.payload;
  // make the call to the api
  const apiCall = call(api.getDocumento, documentoId);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(documentoSuccess(response.data));
  } else {
    yield put(documentoFailure(response.data));
  }
}

function* getAllDocumentos(api, action) {
  const { options } = action;
  // make the call to the api
  const apiCall = call(api.getAllDocumentos, options);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(documentoAllSuccess(response.data, response.headers));
  } else {
    yield put(documentoAllFailure(response.data));
  }
}

function* getAllDocumentosByDadoPessoalId(api, action) {
  const personalId = action.payload.personalId;
  const  options  = action.payload.options;
  // make the call to the api
  const apiCall = call(api.getAllDocumentosByDadoPessoalId, personalId, options);
  const response = yield call(callApi, apiCall);
  // success?
  if (response.ok) {
    yield put(documentoAllSuccess(response));
  } else {
    yield put(documentoAllFailure(response.data));
  }
}


function* updateDocumento(api, action) {
  const documento = action.payload;
  // make the call to the api
  const idIsNotNull = !(documento.id === null || documento.id === undefined);
  const apiCall = call(idIsNotNull ? api.updateDocumento : api.createDocumento, documento);
  const response = yield call(callApi, apiCall);
  // success?
  if (response.ok) {
    yield put(documentoUpdateSuccess(response.data));
  } else {
    console.log('documentoUpdateFailure -> ', response.data);
    yield put(documentoUpdateFailure(response.data));
  }
}

function* deleteDocumento(api, action) {
  const documentoId = action.payload;
  // make the call to the api
  const apiCall = call(api.deleteDocumento, documentoId);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(documentoDeleteSuccess());
  } else {
    yield put(documentoDeleteFailure(response.data));
  }
}

export default {
  getAllDocumentos,
  getAllDocumentosByDadoPessoalId,
  getDocumento,
  deleteDocumento,
  updateDocumento,
};
