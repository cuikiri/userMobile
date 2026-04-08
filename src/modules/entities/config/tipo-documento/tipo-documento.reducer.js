import { loadMoreDataWhenScrolled } from '@/shared/util/pagination-utils';
import { parseHeaderForLinks } from '@/shared/util/url-utils';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  tipoDocumento: { id: undefined },
  tipoDocumentoList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

const tipoDocumentoSlice = createSlice({
  name: 'tipoDocumentos',
  initialState,
  reducers: {
    // --- REQUESTS ---
    tipoDocumentoRequest: (state) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.tipoDocumento = initialState.tipoDocumento;
    },
    tipoDocumentoAllRequest: (state) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    tipoDocumentoByPersonalIdAllRequest: (state) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    tipoDocumentoUpdateRequest: (state) => {
      state.updating = true;
      state.updateSuccess = false;
      state.errorUpdating = null;
    },
    tipoDocumentoDeleteRequest: (state) => {
      state.deleting = true;
      state.errorDeleting = null;
    },

    // --- SUCCESSES ---
    tipoDocumentoSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.tipoDocumento = action.payload; // RTK usa payload por padrão
    },
    tipoDocumentoAllSuccess: (state, action) => {
      const { tipoDocumentoList, headers } = action.payload;
      const links = parseHeaderForLinks(headers?.link);
      
      state.fetchingAll = false;
      state.errorAll = null;
      state.links = links;
      state.totalItems = parseInt(headers?.['x-total-count'], 10) || 0;
      // Lógica de paginação infinita mantida
      state.tipoDocumentoList = loadMoreDataWhenScrolled(state.tipoDocumentoList, tipoDocumentoList, links);
    },
    tipoDocumentoUpdateSuccess: (state, action) => {
      state.updating = false;
      state.updateSuccess = true;
      state.errorUpdating = null;
      state.tipoDocumento = action.payload;
    },
    tipoDocumentoDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.tipoDocumento = initialState.tipoDocumento;
    },

    // --- FAILURES ---
    tipoDocumentoFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload;
    },
    tipoDocumentoAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload;
      state.tipoDocumentoList = [];
    },
    tipoDocumentoUpdateFailure: (state, action) => {
      state.updating = false;
      state.updateSuccess = false;
      state.errorUpdating = action.payload;
    },
    tipoDocumentoDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload;
    },

    // --- RESET ---
    tipoDocumentoReset: () => initialState,
  },
});

// O RTK gera as Actions automaticamente com base nos nomes dos reducers
export const {
  tipoDocumentoRequest,
  tipoDocumentoAllRequest,
  tipoDocumentoByPersonalIdAllRequest,
  tipoDocumentoUpdateRequest,
  tipoDocumentoDeleteRequest,
  tipoDocumentoSuccess,
  tipoDocumentoAllSuccess,
  tipoDocumentoUpdateSuccess,
  tipoDocumentoDeleteSuccess,
  tipoDocumentoFailure,
  tipoDocumentoAllFailure,
  tipoDocumentoUpdateFailure,
  tipoDocumentoDeleteFailure,
  tipoDocumentoReset,
} = tipoDocumentoSlice.actions;

export default tipoDocumentoSlice.reducer;

export const TipoDocumentoActions = tipoDocumentoSlice.actions;
