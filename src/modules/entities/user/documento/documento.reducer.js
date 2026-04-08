import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  documento: { id: undefined },
  documentoList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

const documentoSlice = createSlice({
  name: 'documento',
  initialState,
  reducers: {
    // Equivale ao documentoRequest
    documentoRequest: (state) => {
      state.fetchingOne = true;
      state.errorOne = null;
    },
    // Equivale ao documentoAllRequest
    documentoAllRequest: (state) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    documentoAllByPersonalIdRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    // Equivale ao documentoSuccess
    documentoSuccess: (state, action) => {
      state.fetchingOne = false;
      state.documento = action.payload;
    },
    // Equivale ao documentoAllSuccess
    documentoAllSuccess: (state, action) => {
      const { data, headers } = action.payload;
      // Aqui você usaria suas funções utilitárias de paginação
      state.fetchingAll = false;
      state.documentoList = data; 
      state.totalItems = data.size;
    },
    // Equivale ao documentoUpdateSuccess
    documentoUpdateRequest: (state, action) => {
      state.updateSuccess = false;
      state.updating = true;
    },
    documentoUpdateSuccess: (state, action) => {
      state.updating = false;
      state.updateSuccess = true;
      state.documento = action.payload;
    },
    documentoDeleteRequest: (state, action) => {
      state.deleting = true;
    },
    documentoDeleteSuccess: (state, action) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.documento = initialState.documento;
    },
    documentoFailure: (state, action) => {
      const { error } = action;
      state.fetchingOne = false;
      state.errorOne = error;
      state.documento = initialState.documento;
    },
    documentoAllFailure: (state, action) => {
      const { error } = action;
      state.fetchingAll = false;
      state.errorAll = error;
      state.documentoList = [];
    },
    documentoUpdateFailure: (state, action) => {
      const { error } = action;
      state.updateSuccess = false;
      state.updating = false;
      state.errorUpdating = error;
      state.documento = state.documento;
    },
    documentoDeleteFailure: (state, action) => {
      const { error } = action;
      state.deleting = false;
      state.errorDeleting = error;
      state.documento = state.documento;
    },
    // Equivale ao documentoReset
    documentoReset: () => initialState,
    
    // ... Adicionar os outros reducers (Failure, Delete) seguindo a mesma lógica
  },
});

export const { 
  documentoRequest, 
  documentoAllRequest,
  documentoAllByPersonalIdRequest, 
  documentoSuccess, 
  documentoAllSuccess, 
  documentoReset,
  documentoUpdateRequest,
  documentoUpdateSuccess,
  documentoDeleteRequest,
  documentoDeleteSuccess,
  documentoFailure,
  documentoAllFailure,
  documentoUpdateFailure,
  documentoDeleteFailure
} = documentoSlice.actions;

export default documentoSlice.reducer;

export const DocumentoTypes = {
  DOCUMENTO_REQUEST: documentoSlice.actions.documentoRequest.type,
  DOCUMENTO_ALL_REQUEST: documentoSlice.actions.documentoAllRequest.type,
  DOCUMENTO_ALL_BY_PERSONAL_ID_REQUEST: documentoSlice.actions.documentoAllByPersonalIdRequest.type,
  DOCUMENTO_UPDATE_REQUEST: documentoSlice.actions.documentoUpdateRequest.type,
  DOCUMENTO_DELETE_REQUEST: documentoSlice.actions.documentoDeleteRequest.type,

  DOCUMENTO_SUCCESS: documentoSlice.actions.documentoSuccess.type,
  DOCUMENTO_ALL_SUCCESS: documentoSlice.actions.documentoAllSuccess.type,
  DOCUMENTO_UPDATE_SUCCESS: documentoSlice.actions.documentoUpdateSuccess.type,
  DOCUMENTO_DELETE_SUCCESS: documentoSlice.actions.documentoDeleteSuccess.type,

  DOCUMENTO_FAILURE: documentoSlice.actions.documentoFailure.type,
  DOCUMENTO_ALL_FAILURE: documentoSlice.actions.documentoAllFailure.type,
  DOCUMENTO_UPDATE_FAILURE: documentoSlice.actions.documentoUpdateFailure.type,
  DOCUMENTO_DELETE_FAILURE: documentoSlice.actions.documentoDeleteFailure.type,
  DOCUMENTO_RESET: documentoSlice.actions.documentoReset.type,
}

export const DocumentoActions = documentoSlice.actions;