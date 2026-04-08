import { loadMoreDataWhenScrolled } from '@/shared/util/pagination-utils';
import { parseHeaderForLinks } from '@/shared/util/url-utils';
import { createSlice } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  tipoPessoa: { id: undefined },
  tipoPessoaList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

const tipoPessoaSlice = createSlice({
  name: 'tipoPessoa',
  initialState: INITIAL_STATE,
  reducers: {
    // Requests
    tipoPessoaRequest: (state) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.tipoPessoa = INITIAL_STATE.tipoPessoa;
    },
    tipoPessoaAllRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    tipoPessoaUpdateRequest: (state) => {
      state.updateSuccess = false;
      state.updating = true;
    },
    tipoPessoaDeleteRequest: (state) => {
      state.deleting = true;
    },

    // Success
    tipoPessoaSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.tipoPessoa = action.payload;
    },
    tipoPessoaAllSuccess: (state, action) => {
      const { tipoPessoaList, headers } = action.payload;
      const links = parseHeaderForLinks(headers.link);
      
      state.fetchingAll = false;
      state.errorAll = null;
      state.links = links;
      state.totalItems = parseInt(headers['x-total-count'], 10);
      // O Immer lida com a mutação do array através da util
      state.tipoPessoaList = loadMoreDataWhenScrolled(state.tipoPessoaList, tipoPessoaList, links);
    },
    tipoPessoaUpdateSuccess: (state, action) => {
      state.updateSuccess = true;
      state.updating = false;
      state.errorUpdating = null;
      state.tipoPessoa = action.payload;
    },
    tipoPessoaDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.tipoPessoa = INITIAL_STATE.tipoPessoa;
    },

    // Failure
    tipoPessoaFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload;
      state.tipoPessoa = INITIAL_STATE.tipoPessoa;
    },
    tipoPessoaAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload;
      state.tipoPessoaList = [];
    },
    tipoPessoaUpdateFailure: (state, action) => {
      state.updateSuccess = false;
      state.updating = false;
      state.errorUpdating = action.payload;
    },
    tipoPessoaDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload;
    },

    // Reset
    tipoPessoaReset: () => INITIAL_STATE,
  },
});

export const TipoPessoaActions = tipoPessoaSlice.actions;

// Exporta as Actions (Creators)
//export const {
//  tipoPessoaRequest,
//  tipoPessoaAllRequest,
//  tipoPessoaUpdateRequest,
//  tipoPessoaDeleteRequest,
//  tipoPessoaSuccess,
//  tipoPessoaAllSuccess,
//  tipoPessoaUpdateSuccess, 
//  tipoPessoaDeleteSuccess, 
//  tipoPessoaFailure, 
//  tipoPessoaAllFailure, 
//  tipoPessoaUpdateFailure, 
//  tipoPessoaDeleteFailure, 
//  tipoPessoaReset 
//} = accountSlice.actions;

// Mantém compatibilidade de Types para as Sagas
export const TipoPessoaTypes = {
  TIPO_PESSOA_REQUEST: tipoPessoaSlice.actions.tipoPessoaRequest.type,
  TIPO_PESSOA_ALL_REQUEST: tipoPessoaSlice.actions.tipoPessoaAllRequest.type,

  TIPO_PESSOA_UPDATE_REQUEST: tipoPessoaSlice.actions.tipoPessoaUpdateRequest.type,
  TIPO_PESSOA_DELETE_REQUEST: tipoPessoaSlice.actions.tipoPessoaDeleteRequest.type,
  TIPO_PESSOA_SUCCESS: tipoPessoaSlice.actions.tipoPessoaSuccess.type,
  TIPO_PESSOA_ALL_SSUCCESS: tipoPessoaSlice.actions.tipoPessoaAllSuccess.type,
  TIPO_PESSOA_UPDATE_SUCCESS: tipoPessoaSlice.actions.tipoPessoaUpdateSuccess.type,
  TIPO_PESSOA_DELETE_SUCCESS: tipoPessoaSlice.actions.tipoPessoaDeleteSuccess.type,
  TIPO_PESSOA_FAILURE: tipoPessoaSlice.actions.tipoPessoaFailure.type,
  TIPO_PESSOA_ALL_FAILURE: tipoPessoaSlice.actions.tipoPessoaAllFailure.type,
  TIPO_PESSOA_UPDATE_FAILURE: tipoPessoaSlice.actions.tipoPessoaUpdateFailure.type,
  TIPO_PESSOA_DELETE_FAILURE: tipoPessoaSlice.actions.tipoPessoaDeleteFailure.type,
  TIPO_PESSOA_RESET: tipoPessoaSlice.actions.tipoPessoaReset.type,
};

export default tipoPessoaSlice.reducer;


    
    
    
    
    
    
    
    
    
    
