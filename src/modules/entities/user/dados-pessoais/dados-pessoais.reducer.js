import { loadMoreDataWhenScrolled } from '@/shared/util/pagination-utils';
import { parseHeaderForLinks } from '@/shared/util/url-utils';
import { createSlice } from '@reduxjs/toolkit';

/* ------------- Initial State ------------- */
const INITIAL_STATE = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  dadosPessoaisDecision: { },
  dadosPessoais: { id: undefined },
  dadosPessoaisList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

const dadosPessoaisSlice = createSlice({
  name: 'dadosPessoais',
  initialState: INITIAL_STATE,
  reducers: {
    // Requests (Triggers para Sagas)
    dadosPessoaisRequest: (state, action) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.dadosPessoais = INITIAL_STATE.dadosPessoais;
    },
    dadosPessoaisByUserRequest: (state) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.dadosPessoais = INITIAL_STATE.dadosPessoais;
      state.dadosPessoaisDecision = INITIAL_STATE.dadosPessoaisDecision;
    },
    dadosPessoaisAllRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    dadosPessoaisUpdateRequest: (state, action) => {
      state.updateSuccess = false;
      state.updating = true;
    },
    dadosPessoaisDeleteRequest: (state, action) => {
      state.deleting = true;
    },

    // Success Handlers
    dadosPessoaisSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.dadosPessoais = action.payload; // action.payload = dadosPessoais
    },
    dadosPessoaisMultiSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.dadosPessoaisDecision = action.payload; // action.payload = dadosPessoais
    },
    dadosPessoaisAllSuccess: (state, action) => {
      const { dadosPessoaisList, headers } = action.payload;
      const links = parseHeaderForLinks(headers.link);
      
      state.fetchingAll = false;
      state.errorAll = null;
      state.links = links;
      state.totalItems = parseInt(headers['x-total-count'], 10);
      // O Immer lida com a mutação do array através da função utilitária
      state.dadosPessoaisList = loadMoreDataWhenScrolled(state.dadosPessoaisList, dadosPessoaisList, links);
    },
    dadosPessoaisUpdateSuccess: (state, action) => {
      state.updateSuccess = true;
      state.updating = false;
      state.errorUpdating = null;
      state.dadosPessoais = action.payload;
    },
    dadosPessoaisDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.dadosPessoais = INITIAL_STATE.dadosPessoais;
    },

    // Failure Handlers
    dadosPessoaisFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload;
      state.dadosPessoais = INITIAL_STATE.dadosPessoais;
    },
    dadosPessoaisAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload;
      state.dadosPessoaisList = [];
    },
    dadosPessoaisUpdateFailure: (state, action) => {
      state.updating = false;
      state.updateSuccess = false;
      state.errorUpdating = action.payload;
    },
    dadosPessoaisDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload;
    },

    // Reset
    dadosPessoaisReset: () => INITIAL_STATE,
  },
});

/* ------------- Exportando ------------- */
export const { 
  dadosPessoaisRequest, 
  dadosPessoaisByUserRequest,
  dadosPessoaisAllRequest, 
  dadosPessoaisUpdateRequest, 
  dadosPessoaisDeleteRequest, 
  dadosPessoaisSuccess, 
  dadosPessoaisMultiSuccess,
  dadosPessoaisAllSuccess, 
  dadosPessoaisUpdateSuccess,
  dadosPessoaisDeleteSuccess,
  dadosPessoaisFailure,
  dadosPessoaisAllFailure,
  dadosPessoaisUpdateFailure,
  dadosPessoaisDeleteFailure,
  dadosPessoaisReset
} = dadosPessoaisSlice.actions;
// Substitui o Creators do Reduxsauce
export const DadosPessoaisActions = dadosPessoaisSlice.actions;

// Mantém compatibilidade com tipos se as Sagas ainda usarem strings
export const DadosPessoaisTypes = {
  DADOS_PESSOAIS_REQUEST: dadosPessoaisSlice.actions.dadosPessoaisRequest.type,
  DADOS_PESSOAIS_BY_USER_REQUEST: dadosPessoaisSlice.actions.dadosPessoaisByUserRequest.type,
  DADOS_PESSOAIS_ALL_REQUEST: dadosPessoaisSlice.actions.dadosPessoaisAllRequest.type,
  DAOOS_PESSOAIS_UPDATE_REQUEST: dadosPessoaisSlice.actions.dadosPessoaisUpdateRequest.type,
  DADOS_PESSOAIS_DELETE_REQUEST: dadosPessoaisSlice.actions.dadosPessoaisDeleteRequest.type,
  DADOS_PESSOAIS_SUCCESS: dadosPessoaisSlice.actions.dadosPessoaisSuccess.type,
  DADOS_PESSOAIS_MULTI_SUCCESS: dadosPessoaisSlice.actions.dadosPessoaisMultiSuccess.type,
  DADOS_PESSOAIS_ALL_SUCCESS: dadosPessoaisSlice.actions.dadosPessoaisAllSuccess.type,
  DADOS_PESSOAIS_UPDATE_SUCCESS: dadosPessoaisSlice.actions.dadosPessoaisUpdateSuccess.type,
  DADOS_PESSOAIS_DELETE_SUCCESS: dadosPessoaisSlice.actions.dadosPessoaisDeleteSuccess.type,
  DADOS_PESSOAIS_FAILURE: dadosPessoaisSlice.actions.dadosPessoaisFailure.type,
  DADOS_PESSOAIS_ALL_FAILURE: dadosPessoaisSlice.actions.dadosPessoaisAllFailure.type,
  DADOS_PESSOAIS_UPDATE_FAILURE: dadosPessoaisSlice.actions.dadosPessoaisUpdateFailure.type,
  DADOS_PESSOAIS_DELETE_FAILURE : dadosPessoaisSlice.actions.dadosPessoaisDeleteFailure.type,
  DADOS_PESSOAIS_RESET: dadosPessoaisSlice.actions.dadosPessoaisReset.type,
};

export default dadosPessoaisSlice.reducer;
