import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
import {
  fotoDocumentoAllFailure,
  fotoDocumentoAllSuccess,
  fotoDocumentoDeleteFailure,
  fotoDocumentoDeleteSuccess,
  fotoDocumentoFailure,
  fotoDocumentoSuccess,
  fotoDocumentoUpdateFailure,
  fotoDocumentoUpdateSuccess
} from './foto-documento.reducer';

function* getFotoDocumento(api, action) {
  const { fotoDocumentoId } = action.payload;
  // make the call to the api
  const apiCall = call(api.getFotoDocumento, fotoDocumentoId);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(fotoDocumentoSuccess(response.data));
  } else {
    yield put(fotoDocumentoFailure(response.data));
  }
}

function* getAllFotoDocumentosByDocumentoId(api, action) {
  const documentoId = action.payload.documentoId;
  const  options  = action.payload.options;
  // make the call to the api
  const apiCall = call(api.getAllFotoDocumentosByDocumentoId, documentoId, options);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(fotoDocumentoAllSuccess(response.data, response.headers));
  } else {
    yield put(fotoDocumentoAllFailure(response.data));
  }
}

function* getAllFotoDocumentos(api, action) {
  const { options } = action;
  // make the call to the api
  const apiCall = call(api.getAllFotoDocumentos, options);
  const response = yield call(callApi, apiCall);
  
  // success?
  if (response.ok) {
    yield put(fotoDocumentoAllSuccess(response.data, response.headers));
  } else {
    yield put(fotoDocumentoAllFailure(response.data));
  }
}

function* updateFotoDocumento(api, action) {
  const { fotoDocumento } = action.payload;
  // make the call to the api
  const idIsNotNull = !(fotoDocumento.id === null || fotoDocumento.id === undefined || fotoDocumento.id === '');
  const apiCall = call(idIsNotNull ? api.updateFotoDocumento : api.createFotoDocumento, fotoDocumento);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(fotoDocumentoUpdateSuccess(response.data));
  } else {
    yield put(fotoDocumentoUpdateFailure(response.data));
  }
}

function* deleteFotoDocumento(api, action) {
  const { fotoDocumentoId } = action.payload;
  // make the call to the api
  const apiCall = call(api.deleteFotoDocumento, fotoDocumentoId);
  const response = yield call(callApi, apiCall);

  // success?
  if (response.ok) {
    yield put(fotoDocumentoDeleteSuccess());
  } else {
    yield put(fotoDocumentoDeleteFailure(response.data));
  }
}

export default {
  getAllFotoDocumentos,
  getAllFotoDocumentosByDocumentoId,
  getFotoDocumento,
  deleteFotoDocumento,
  updateFotoDocumento,
};
