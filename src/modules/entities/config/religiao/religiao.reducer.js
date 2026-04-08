import { loadMoreDataWhenScrolled } from '@/shared/util/pagination-utils';
import { parseHeaderForLinks } from '@/shared/util/url-utils';
import { createSlice } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  religiao: { id: undefined },
  religiaoList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

const religiaoSlice = createSlice({
  name: 'religiao',
  initialState: INITIAL_STATE,
  reducers: {
    // Triggers para Sagas (Requests)
    religiaoRequest: (state) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.religiao = INITIAL_STATE.religiao;
    },
    religiaoAllRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    religiaoUpdateRequest: (state) => {
      state.updating = true;
      state.updateSuccess = false;
    },
    religiaoDeleteRequest: (state) => {
      state.deleting = true;
    },

    // Handlers de Sucesso (Action.payload substitui os argumentos soltos)
    religiaoSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.religiao = action.payload;
    },
    religiaoAllSuccess: (state, action) => {
      const { religiaoList, headers } = action.payload;
      const links = parseHeaderForLinks(headers.link);
      
      state.fetchingAll = false;
      state.errorAll = null;
      state.links = links;
      state.totalItems = parseInt(headers['x-total-count'], 10);
      // Mutação direta permitida pelo Immer
      state.religiaoList = loadMoreDataWhenScrolled(state.religiaoList, religiaoList, links);
    },
    religiaoUpdateSuccess: (state, action) => {
      state.updateSuccess = true;
      state.updating = false;
      state.errorUpdating = null;
      state.religiao = action.payload;
    },
    religiaoDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.religiao = INITIAL_STATE.religiao;
    },

    // Handlers de Falha
    religiaoFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload;
    },
    religiaoAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload;
      state.religiaoList = [];
    },
    religiaoUpdateFailure: (state, action) => {
      state.updating = false;
      state.updateSuccess = false;
      state.errorUpdating = action.payload;
    },
    religiaoDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload;
    },

    // Reset total do estado
    religiaoReset: () => INITIAL_STATE,
  },
});

/* ------------- Exportando Actions e Reducer ------------- */

export const ReligiaoActions = religiaoSlice.actions;

// Para compatibilidade com as Sagas que usam strings
export const ReligiaoTypes = {
  RELIGIAO_REQUEST: religiaoSlice.actions.religiaoRequest.type,
  RELIGIAO_ALL_REQUEST: religiaoSlice.actions.religiaoAllRequest.type,
  // Adicione os outros se necessário
  RELIGIAO_UPDATE_REQUEST: religiaoSlice.actions.religiaoUpdateRequest.type,
  RELIGIAO_DELETE_REQUEST: religiaoSlice.actions.religiaoDeleteRequest.type,
  RELIGIAO_SUCCESS: religiaoSlice.actions.religiaoSuccess.type,
  RELIGIAO_ALL_SSUCCESS: religiaoSlice.actions.religiaoAllSuccess.type,
  RELIGIAO_UPDATE_SUCCESS: religiaoSlice.actions.religiaoUpdateSuccess.type,
  RELIGIAO_DELETE_SUCCESS: religiaoSlice.actions.religiaoDeleteSuccess.type,
  RELIGIAO_FAILURE: religiaoSlice.actions.religiaoFailure.type,
  RELIGIAO_ALL_FAILURE: religiaoSlice.actions.religiaoAllFailure.type,
  RELIGIAO_UPDATE_FAILURE: religiaoSlice.actions.religiaoUpdateFailure.type,
  RELIGIAO_DELETE_FAILURE: religiaoSlice.actions.religiaoDeleteFailure.type,
  RELIGIAO_RESET: religiaoSlice.actions.religiaoReset.type,
};

export default religiaoSlice.reducer;
