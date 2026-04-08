import { createSlice } from '@reduxjs/toolkit';

/* ------------- Tipagem do Estado ------------- */

const initialState = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  fotoDocumento: { id: undefined },
  fotoDocumentoList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

/* ------------- Slice ------------- */

const fotoDocumentoSlice = createSlice({
  name: 'fotoDocumento',
  initialState,
  reducers: {
    // Requests
    fotoDocumentoRequest: (state, action) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.fotoDocumento = initialState.fotoDocumento;
    },
    fotoDocumentoAllRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    fotoDocumentoAllByDocumentoIdRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    fotoDocumentoUpdateRequest: (state, action) => {
      state.updating = true;
      state.updateSuccess = false;
    },
    fotoDocumentoDeleteRequest: (state, action) => {
      state.deleting = true;
    },

    // Successes
    fotoDocumentoSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.fotoDocumento = action.payload;
    },
    fotoDocumentoAllSuccess: (state, action) => {
      const fotoDocumentoList = action.payload;
      //const headers = action.headers;
      //const links = parseHeaderForLinks(!headers?.link ?? '');
      
      state.fetchingAll = false;
      state.errorAll = null;
      state.fotoDocumentoList = fotoDocumentoList;
      //state.links = links;
      //state.totalItems = parseInt(headers['x-total-count'], 10);
      //state.fotoDocumentoList = loadMoreDataWhenScrolled(state.fotoDocumentoList, fotoDocumentoList, links);
    },
    fotoDocumentoUpdateSuccess: (state, action) => {
      state.updating = false;
      state.updateSuccess = true;
      state.errorUpdating = null;
      state.fotoDocumento = action.payload;
    },
    fotoDocumentoDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.fotoDocumento = initialState.fotoDocumento;
    },

    // Failures
    fotoDocumentoFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload;
      state.fotoDocumento = initialState.fotoDocumento;
    },
    fotoDocumentoAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload;
      state.fotoDocumentoList = [];
    },
    fotoDocumentoUpdateFailure: (state, action) => {
      state.updating = false;
      state.updateSuccess = false;
      state.errorUpdating = action.payload;
    },
    fotoDocumentoDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload;
    },

    // Reset
    fotoDocumentoReset: () => initialState,
  },
});

/* ------------- Exports ------------- */

export const {
  fotoDocumentoRequest,
  fotoDocumentoAllRequest,
  fotoDocumentoAllByDocumentoIdRequest,
  fotoDocumentoUpdateRequest,
  fotoDocumentoDeleteRequest,
  fotoDocumentoSuccess,
  fotoDocumentoAllSuccess,
  fotoDocumentoUpdateSuccess,
  fotoDocumentoDeleteSuccess,
  fotoDocumentoFailure,
  fotoDocumentoAllFailure,
  fotoDocumentoUpdateFailure,
  fotoDocumentoDeleteFailure,
  fotoDocumentoReset,
} = fotoDocumentoSlice.actions;

export default fotoDocumentoSlice.reducer;

export const FotoDocumentoTypes = {
  FOTO_DOCUMENTO_REQUEST: fotoDocumentoSlice.actions.fotoDocumentoRequest,
  FOTO_DOCUMENTO_ALL_REQUEST: fotoDocumentoSlice.actions.fotoDocumentoAllRequest,
  FOTO_DOCUMENTO_ALL_BY_DOCUMENTO_ID_REQUEST: fotoDocumentoSlice.actions.fotoDocumentoAllByDocumentoIdRequest,
  FOTO_DOCUMENTO_UPDATE_REQUEST: fotoDocumentoSlice.actions.fotoDocumentoUpdateRequest,
  FOTO_DOCUMENTO_DELETE_REQUEST: fotoDocumentoSlice.actions.fotoDocumentoDeleteRequest,

  FOTO_DOCUMENTO_SUCCESS: fotoDocumentoSlice.actions.fotoDocumentoSuccess,
  FOTO_DOCUMENTO_ALL_SUCCESS: fotoDocumentoSlice.actions.fotoDocumentoAllSuccess,
  FOTO_DOCUMENTO_UPDATE_SUCCESS: fotoDocumentoSlice.actions.fotoDocumentoUpdateSuccess,
  FOTO_DOCUMENTO_DELETE_SUCCESS: fotoDocumentoSlice.actions.fotoDocumentoDeleteSuccess,

  FOTO_DOCUMENTO_FAILURE: fotoDocumentoSlice.actions.fotoDocumentoFailure,
  FOTO_DOCUMENTO_ALL_FAILURE: fotoDocumentoSlice.actions.fotoDocumentoAllFailure,
  FOTO_DOCUMENTO_UPDATE_FAILURE: fotoDocumentoSlice.actions.fotoDocumentoUpdateFailure,
  FOTO_DOCUMENTO_DELETE_FAILURE: fotoDocumentoSlice.actions.fotoDocumentoDeleteFailure,
  FOTO_DOCUMENTO_RESET: fotoDocumentoSlice.actions.fotoDocumentoReset,
};

export const FotoDocumentoActions = fotoDocumentoSlice.actions;