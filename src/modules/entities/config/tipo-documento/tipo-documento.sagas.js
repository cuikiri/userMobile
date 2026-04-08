import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
// Importamos as actions geradas pelo createSlice
import * as TipoDocumentoActions from './tipo-documento.reducer';

function* getTipoDocumento(api, action) {
  const tipoDocumentoId = action.payload; // RTK passa o argumento direto no payload
  const apiCall = call(api.getTipoDocumento, tipoDocumentoId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(TipoDocumentoActions.tipoDocumentoSuccess(response.data));
  } else {
    yield put(TipoDocumentoActions.tipoDocumentoFailure(response.data));
  }
}

function* getAllTipoDocumentos(api, action) {
  const options = action.payload;
  const apiCall = call(api.getAllTipoDocumentos, options);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    // No RTK, passamos um único objeto se houver mais de um parâmetro
    yield put(TipoDocumentoActions.tipoDocumentoAllSuccess({ 
      tipoDocumentoList: response.data, 
      headers: response.headers 
    }));
  } else {
    yield put(TipoDocumentoActions.tipoDocumentoAllFailure(response.data));
  }
}

function* updateTipoDocumento(api, action) {
  const tipoDocumento = action.payload;
  const idIsNotNull = !(tipoDocumento.id === null || tipoDocumento.id === undefined);
  
  const apiCall = call(idIsNotNull ? api.updateTipoDocumento : api.createTipoDocumento, tipoDocumento);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(TipoDocumentoActions.tipoDocumentoUpdateSuccess(response.data));
  } else {
    yield put(TipoDocumentoActions.tipoDocumentoUpdateFailure(response.data));
  }
}

function* deleteTipoDocumento(api, action) {
  const tipoDocumentoId = action.payload;
  const apiCall = call(api.deleteTipoDocumento, tipoDocumentoId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(TipoDocumentoActions.tipoDocumentoDeleteSuccess());
  } else {
    yield put(TipoDocumentoActions.tipoDocumentoDeleteFailure(response.data));
  }
}

export default {
  getAllTipoDocumentos,
  getTipoDocumento,
  deleteTipoDocumento,
  updateTipoDocumento,
};
