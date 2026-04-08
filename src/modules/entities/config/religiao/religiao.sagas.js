import { callApi } from '@/shared/sagas/call-api.saga';
import { call, put } from 'redux-saga/effects';
import { ReligiaoActions } from './religiao.reducer'; // Novo Slice RTK

function* getReligiao(api, action) {
  // No RTK, o dado enviado pelo dispatch chega em action.payload
  const { religiaoId } = action.payload; 
  
  const apiCall = call(api.getReligiao, religiaoId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(ReligiaoActions.religiaoSuccess(response.data));
  } else {
    yield put(ReligiaoActions.religiaoFailure(response.data));
  }
}

function* getAllReligiaos(api, action) {
  const { options } = action.payload;
  
  const apiCall = call(api.getAllReligiaos, options);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    // IMPORTANTE: Passe como um objeto único (payload)
    yield put(ReligiaoActions.religiaoAllSuccess({ 
      religiaoList: response.data, 
      headers: response.headers 
    }));
  } else {
    yield put(ReligiaoActions.religiaoAllFailure(response.data));
  }
}

function* updateReligiao(api, action) {
  const { religiao } = action.payload;
  
  const idIsNotNull = !(religiao.id === null || religiao.id === undefined);
  // Lógica JHipster: decide entre PUT ou POST
  const apiCall = call(idIsNotNull ? api.updateReligiao : api.createReligiao, religiao);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(ReligiaoActions.religiaoUpdateSuccess(response.data));
  } else {
    yield put(ReligiaoActions.religiaoUpdateFailure(response.data));
  }
}

function* deleteReligiao(api, action) {
  const { religiaoId } = action.payload;
  
  const apiCall = call(api.deleteReligiao, religiaoId);
  const response = yield call(callApi, apiCall);

  if (response.ok) {
    yield put(ReligiaoActions.religiaoDeleteSuccess());
  } else {
    yield put(ReligiaoActions.religiaoDeleteFailure(response.data));
  }
}

export default {
  getAllReligiaos,
  getReligiao,
  deleteReligiao,
  updateReligiao,
};
