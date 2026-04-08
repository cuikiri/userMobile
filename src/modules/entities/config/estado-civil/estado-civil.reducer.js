import { createSlice } from '@reduxjs/toolkit';
import { loadMoreDataWhenScrolled } from '../../../../shared/util/pagination-utils';
import { parseHeaderForLinks } from '../../../../shared/util/url-utils';

/* ------------- Initial State ------------- */
const INITIAL_STATE = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  estadoCivil: { id: undefined },
  estadoCivilList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

const estadoCivilSlice = createSlice({
  name: 'estadoCivil',
  initialState: INITIAL_STATE,
  reducers: {
    // Triggers para Sagas (Requests)
    estadoCivilRequest: (state, action) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.estadoCivil = INITIAL_STATE.estadoCivil;
    },
    estadoCivilAllRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    estadoCivilUpdateRequest: (state, action) => {
      state.updating = true;
      state.updateSuccess = false;
    },
    estadoCivilDeleteRequest: (state, action) => {
      state.deleting = true;
    },

    // Handlers de Sucesso (chamados via yield put nas Sagas)
    estadoCivilSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.estadoCivil = action.payload; // action.payload = estadoCivil
    },
    estadoCivilAllSuccess: (state, action) => {
      const { estadoCivilList, headers } = action.payload;
      const links = parseHeaderForLinks(headers.link);

      state.fetchingAll = false;
      state.errorAll = null;
      state.links = links;
      state.totalItems = parseInt(headers['x-total-count'], 10);
      // O Immer permite mutar o estado diretamente aqui
      state.estadoCivilList = loadMoreDataWhenScrolled(state.estadoCivilList, estadoCivilList, links);
    },
    estadoCivilUpdateSuccess: (state, action) => {
      state.updating = false;
      state.updateSuccess = true;
      state.errorUpdating = null;
      state.estadoCivil = action.payload;
    },
    estadoCivilDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.estadoCivil = INITIAL_STATE.estadoCivil;
    },

    // Handlers de Erro
    estadoCivilFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload;
    },
    estadoCivilAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload;
      state.estadoCivilList = [];
    },
    estadoCivilUpdateFailure: (state, action) => {
      state.updating = false;
      state.updateSuccess = false;
      state.errorUpdating = action.payload;
    },
    estadoCivilDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload;
    },

    // Reset
    estadoCivilReset: () => INITIAL_STATE,
  },
});

/* ------------- Exportando ------------- */

export const EstadoCivilActions = estadoCivilSlice.actions;

// Mantendo compatibilidade de nomes se necessário para as Sagas
export const EstadoCivilTypes = {
  ESTADO_CIVIL_REQUEST: estadoCivilSlice.actions.estadoCivilRequest.type,
  ESTADO_CIVIL_ALL_REQUEST: estadoCivilSlice.actions.estadoCivilAllRequest.type,
  // Adicione os outros se necessário
  ESTADO_CIVIL_UPDATE_REQUEST: estadoCivilSlice.actions.estadoCivilUpdateRequest.type,
  ESTADO_CIVIL_DELETE_REQUEST: estadoCivilSlice.actions.estadoCivilDeleteRequest.type,
  ESTADO_CIVIL_SUCCESS: estadoCivilSlice.actions.estadoCivilSuccess.type,
  ESTADO_CIVIL_ALL_SSUCCESS: estadoCivilSlice.actions.estadoCivilAllSuccess.type,
  ESTADO_CIVIL_UPDATE_SUCCESS: estadoCivilSlice.actions.estadoCivilUpdateSuccess.type,
  ESTADO_CIVIL_DELETE_SUCCESS: estadoCivilSlice.actions.estadoCivilDeleteSuccess.type,
  ESTADO_CIVIL_FAILURE: estadoCivilSlice.actions.estadoCivilFailure.type,
  ESTADO_CIVIL_ALL_FAILURE: estadoCivilSlice.actions.estadoCivilAllFailure.type,
  ESTADO_CIVIL_UPDATE_FAILURE: estadoCivilSlice.actions.estadoCivilUpdateFailure.type,
  ESTADO_CIVIL_DELETE_FAILURE: estadoCivilSlice.actions.estadoCivilDeleteFailure.type,
  ESTADO_CIVIL_RESET: estadoCivilSlice.actions.estadoCivilReset.type,
};

export default estadoCivilSlice.reducer;
