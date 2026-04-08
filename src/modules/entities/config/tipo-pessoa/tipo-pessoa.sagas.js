import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
import { TipoPessoaActions } from './tipo-pessoa.reducer'; // Novo Slice RTK

function* getTipoPessoa(api, action) {
  // No RTK, o dado chega em action.payload
  const tipoPessoaId = action.payload; 
  
  const apiCall = call(api.getTipoPessoa, tipoPessoaId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(TipoPessoaActions.tipoPessoaSuccess(response.data));
  } else {
    yield put(TipoPessoaActions.tipoPessoaFailure(response.data));
  }
}

function* getAllTipoPessoas(api, action) {
  const options = action.payload;
  
  const apiCall = call(api.getAllTipoPessoas, options);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    // IMPORTANTE: Agrupar em um objeto único para o payload do RTK
    yield put(TipoPessoaActions.tipoPessoaAllSuccess({ 
      tipoPessoaList: response.data, 
      headers: response.headers 
    }));
  } else {
    yield put(TipoPessoaActions.tipoPessoaAllFailure(response.data));
  }
}

function* updateTipoPessoa(api, action) {
  const tipoPessoa = action.payload;
  
  const idIsNotNull = !(tipoPessoa.id === null || tipoPessoa.id === undefined);
  // Lógica de decisão entre PUT (update) ou POST (create)
  const apiCall = call(idIsNotNull ? api.updateTipoPessoa : api.createTipoPessoa, tipoPessoa);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(TipoPessoaActions.tipoPessoaUpdateSuccess(response.data));
  } else {
    yield put(TipoPessoaActions.tipoPessoaUpdateFailure(response.data));
  }
}

function* deleteTipoPessoa(api, action) {
  const tipoPessoaId = action.payload;
  
  const apiCall = call(api.deleteTipoPessoa, tipoPessoaId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(TipoPessoaActions.tipoPessoaDeleteSuccess());
  } else {
    yield put(TipoPessoaActions.tipoPessoaDeleteFailure(response.data));
  }
}

export default {
  getAllTipoPessoas,
  getTipoPessoa,
  deleteTipoPessoa,
  updateTipoPessoa,
};
