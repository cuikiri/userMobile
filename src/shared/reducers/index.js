import ReduxPersist from '@/config/redux-persist';
import { combineReducers } from '@reduxjs/toolkit'; // RTK já exporta combineReducers
import { persistReducer } from 'redux-persist';
import rootSaga from '../sagas';
import configureStore from './create-store';

/* ------------- Assemble The Reducers ------------- */
// DICA: Após converter para RTK, você importará o .reducer (default export do slice)
export const reducers = combineReducers({
  appState: require('./app-state.reducer').default, // Alterado de .reducer para .default (padrão Slice)
  //users: require('./user.reducer').default,
  dadosPessoais: require('@/modules/entities/user/dados-pessoais/dados-pessoais.reducer').default,
  enderecos: require('@/modules/entities/user/endereco/endereco.reducer').default,
  //mensagems: require('../../modules/entities/user/mensagem/mensagem.reducer').default,
  //avisos: require('../../modules/entities/user/aviso/aviso.reducer').default,
  documentos: require('@/modules/entities/user/documento/documento.reducer').default,
  //fotos: require('../../modules/entities/foto/foto/foto.reducer').default,
  //fotoAvatars: require('../../modules/entities/foto/foto-avatar/foto-avatar.reducer').default,
  //fotoIcons: require('../../modules/entities/foto/foto-icon/foto-icon.reducer').default,
  fotoDocumentos: require('@/modules/entities/foto/foto-documento/foto-documento.reducer').default,
  tipoPessoas: require('@/modules/entities/config/tipo-pessoa/tipo-pessoa.reducer').default,
  tipoDocumentos: require('@/modules/entities/config/tipo-documento/tipo-documento.reducer').default,
  //tipoMensagems: require('../../modules/entities/config/tipo-mensagem/tipo-mensagem.reducer').default,
  racas: require('@/modules/entities/config/raca/raca.reducer').default,
  religiaos: require('@/modules/entities/config/religiao/religiao.reducer').default,
  estadoCivils: require('@/modules/entities/config/estado-civil/estado-civil.reducer').default,
  account: require('./account.reducer').default,
  login: require('@/modules/login/login.reducer').default,
  register: require('@/modules/account/register/register.reducer').default,
  changePassword: require('@/modules/account/password/change-password.reducer').default,
  forgotPassword: require('@/modules/account/password-reset/forgot-password.reducer').default,
});

export default () => {
  let finalReducers = reducers;
  
  if (ReduxPersist.active) {
    const persistConfig = ReduxPersist.storeConfig;
    finalReducers = persistReducer(persistConfig, reducers);
  }

  // Chamada para o configureStore que criamos no passo anterior
  let { store, sagasManager, sagaMiddleware } = configureStore(finalReducers, rootSaga);

  /* ------------- Hot Reloading ------------- */
  if (__DEV__ && module.hot) {
    module.hot.accept(() => {
      // No RTK, recarregamos os reducers assim:
      const nextRootReducer = require('./index').reducers;
      store.replaceReducer(
        ReduxPersist.active 
          ? persistReducer(ReduxPersist.storeConfig, nextRootReducer) 
          : nextRootReducer
      );

      const newYieldedSagas = require('../sagas').default;
      sagasManager.cancel();
      sagasManager.done.then(() => {
        sagasManager = sagaMiddleware.run(newYieldedSagas);
      });
    });
  }

  return store;
};
