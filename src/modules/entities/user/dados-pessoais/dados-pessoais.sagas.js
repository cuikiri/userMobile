import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
import {
  dadosPessoaisAllFailure,
  dadosPessoaisAllSuccess,
  dadosPessoaisDeleteFailure,
  dadosPessoaisDeleteSuccess,
  dadosPessoaisFailure,
  dadosPessoaisMultiSuccess,
  dadosPessoaisSuccess,
  dadosPessoaisUpdateFailure,
  dadosPessoaisUpdateSuccess
} from './dados-pessoais.reducer'; // Importe do novo Slice

function* getDadosPessoais(api, action) {
  // No RTK, os argumentos do dispatch vêm em action.payload
  const dadosPessoaisId = action.payload.dadosPessoaisId; 
  const apiCall = call(api.getDadosPessoais, dadosPessoaisId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(dadosPessoaisSuccess(response.data));
  } else {
    yield put(dadosPessoaisFailure(response.data));
  }
}

function* getDadosPessoaisByUser(api) {
  const apiCall = call(api.getDadosPessoaisByUser);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(dadosPessoaisMultiSuccess(response.data));
  } else {
    yield put(dadosPessoaisFailure(response.data));
  }
}



function* getAllDadosPessoais(api, action) {
  const options = action.payload;
  
  const apiCall = call(api.getAllDadosPessoais, options);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    // IMPORTANTE: Passe como um objeto único para o reducer do RTK
    yield put(dadosPessoaisAllSuccess({ 
      dadosPessoaisList: response.data, 
      headers: response.headers 
    }));
  } else {
    yield put(dadosPessoaisAllFailure(response.data));
  }
}

function* updateDadosPessoais(api, action) {
  const dadosPessoais = action.payload;
  const idIsNotNull = !(dadosPessoais.id === null || dadosPessoais.id === undefined);
  //const idIsNotNull = !(dadosPessoais.id === null || dadosPessoais.id === undefined);
  // Mantém a lógica de decidir entre update ou create
  const apiCall = call(idIsNotNull ? api.updateDadosPessoais : api.createDadosPessoais, dadosPessoais);
  const response = yield call(callApi, apiCall);
  if (response.ok) {
    yield put(dadosPessoaisUpdateSuccess(response.data));
  } else {
    yield put(dadosPessoaisUpdateFailure(response.data));
  }
}

function* deleteDadosPessoais(api, action) {
  const dadosPessoaisId = action.payload;
  
  const apiCall = call(api.deleteDadosPessoais, dadosPessoaisId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(dadosPessoaisDeleteSuccess());
  } else {
    yield put(dadosPessoaisDeleteFailure(response.data));
  }
}

export default {
  getAllDadosPessoais,
  getDadosPessoais,
  getDadosPessoaisByUser,
  deleteDadosPessoais,
  updateDadosPessoais,
};
