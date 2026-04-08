import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
import { RacaActions } from './raca.reducer'; // Importe do novo Slice RTK

function* getRaca(api, action) {
  // No RTK, os parâmetros chegam dentro de action.payload
  const { racaId } = action.payload; 
  
  const apiCall = call(api.getRaca, racaId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(RacaActions.racaSuccess(response.data));
  } else {
    yield put(RacaActions.racaFailure(response.data));
  }
}

function* getAllRacas(api, action) {
  const { options } = action.payload;
  
  const apiCall = call(api.getAllRacas, options);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    // IMPORTANTE: Passe como um objeto único para o reducer do RTK
    yield put(RacaActions.racaAllSuccess({ 
      racaList: response.data, 
      headers: response.headers 
    }));
  } else {
    yield put(RacaActions.racaAllFailure(response.data));
  }
}

function* updateRaca(api, action) {
  const { raca } = action.payload;
  
  const idIsNotNull = !(raca.id === null || raca.id === undefined);
  // Lógica de update vs create
  const apiCall = call(idIsNotNull ? api.updateRaca : api.createRaca, raca);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(RacaActions.racaUpdateSuccess(response.data));
  } else {
    yield put(RacaActions.racaUpdateFailure(response.data));
  }
}

function* deleteRaca(api, action) {
  const { racaId } = action.payload;
  
  const apiCall = call(api.deleteRaca, racaId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(RacaActions.racaDeleteSuccess());
  } else {
    yield put(RacaActions.racaDeleteFailure(response.data));
  }
}

export default {
  getAllRacas,
  getRaca,
  deleteRaca,
  updateRaca,
};
