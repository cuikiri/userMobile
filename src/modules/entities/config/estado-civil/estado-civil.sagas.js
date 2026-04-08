import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
import { EstadoCivilActions } from './estado-civil.reducer'; // Importe do novo Slice RTK

function* getEstadoCivil(api, action) {
  // No RTK, os parâmetros chegam dentro de action.payload
  const estadoCivilId = action.payload; 
  
  const apiCall = call(api.getEstadoCivil, estadoCivilId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(EstadoCivilActions.estadoCivilSuccess(response.data));
  } else {
    yield put(EstadoCivilActions.estadoCivilFailure(response.data));
  }
}

function* getAllEstadoCivils(api, action) {
  const options = action.payload;
  
  const apiCall = call(api.getAllEstadoCivils, options);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    // IMPORTANTE: No RTK, passe múltiplos valores como um objeto único
    yield put(EstadoCivilActions.estadoCivilAllSuccess({ 
      estadoCivilList: response.data, 
      headers: response.headers 
    }));
  } else {
    yield put(EstadoCivilActions.estadoCivilAllFailure(response.data));
  }
}

function* updateEstadoCivil(api, action) {
  const estadoCivil = action.payload;
  
  const idIsNotNull = !(estadoCivil.id === null || estadoCivil.id === undefined);
  // Mantém a lógica JHipster de decidir entre PUT (update) ou POST (create)
  const apiCall = call(idIsNotNull ? api.updateEstadoCivil : api.createEstadoCivil, estadoCivil);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(EstadoCivilActions.estadoCivilUpdateSuccess(response.data));
  } else {
    yield put(EstadoCivilActions.estadoCivilUpdateFailure(response.data));
  }
}

function* deleteEstadoCivil(api, action) {
  const estadoCivilId = action.payload;
  
  const apiCall = call(api.deleteEstadoCivil, estadoCivilId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(EstadoCivilActions.estadoCivilDeleteSuccess());
  } else {
    yield put(EstadoCivilActions.estadoCivilDeleteFailure(response.data));
  }
}

export default {
  getAllEstadoCivils,
  getEstadoCivil,
  deleteEstadoCivil,
  updateEstadoCivil,
};
