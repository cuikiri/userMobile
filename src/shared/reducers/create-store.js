import AppConfig from '@/config/app-config';
import ReduxPersist from '@/config/redux-persist';
import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import RehydrationServices from '../services/rehydration.service';

export default (rootReducer, rootSaga) => {
  /* ------------- Saga Middleware ------------- */
  const sagaMiddleware = createSagaMiddleware();

  /* ------------- Create Store ------------- */
  const store = configureStore({
    reducer: rootReducer,
    // RTK configura DevTools automaticamente baseado no process.env.NODE_ENV
    // Mas respeitamos sua configuração de debugMode aqui:
    devTools: AppConfig.debugMode,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        // Desativamos verificação de serializabilidade para compatibilidade com Redux Persist antigo
        serializableCheck: false,
      }).concat(sagaMiddleware),
  });

  /* ------------- Persist Configuration ------------- */
  if (ReduxPersist.active) {
    RehydrationServices.updateReducers(store);
  }

  /* ------------- Kick off Root Saga ------------- */
  const sagasManager = sagaMiddleware.run(rootSaga);

  return {
    store,
    sagasManager,
    sagaMiddleware,
  };
};
