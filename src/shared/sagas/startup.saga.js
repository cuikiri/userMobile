import { put } from 'redux-saga/effects';

// Importe as actions geradas pelos seus Slices do Redux Toolkit
import { loginLoad } from '../../modules/login/login.reducer';
import { accountRequest } from '../reducers/account.reducer';
import { setRehydrationComplete } from '../reducers/app-state.reducer';

// Processa as ações de STARTUP
export function* startup(_action) {
  // No RTK, as actions são funções que você chama diretamente
  yield put(loginLoad()); 
  yield put(accountRequest());
  yield put(setRehydrationComplete(true)); // Passando payload se necessário
}
