import { createSlice } from '@reduxjs/toolkit';

/* ------------- Tipagem do Estado ------------- */

const initialState = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  endereco: { id: undefined },
  enderecoList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

/* ------------- Slice ------------- */

const enderecoSlice = createSlice({
  name: 'endereco',
  initialState,
  reducers: {
    // Requests
    enderecoRequest: (state, action) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.endereco = initialState.endereco;
    },
    enderecoAllRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    enderecoAllByPersonalIdRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    enderecoUpdateRequest: (state, action) => {
      state.updating = true;
      state.updateSuccess = false;
    },
    enderecoDeleteRequest: (state, action) => {
      state.deleting = true;
    },

    // Successes
    enderecoSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.endereco = action.payload;
    },
    enderecoAllSuccess: (state, action) => {
      const enderecoList = action.payload;
      
      state.fetchingAll = false;
      state.errorAll = null;
      state.totalItems = enderecoList.size;
      state.enderecoList = enderecoList;
    },
    enderecoUpdateSuccess: (state, action) => {
      state.updating = false;
      state.updateSuccess = true;
      state.errorUpdating = null;
      state.endereco = action.payload;
    },
    enderecoDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.endereco = initialState.endereco;
    },

    // Failures
    enderecoFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload;
      state.endereco = initialState.endereco;
    },
    enderecoAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload;
      state.enderecoList = [];
    },
    enderecoUpdateFailure: (state, action) => {
      state.updating = false;
      state.updateSuccess = false;
      state.errorUpdating = action.payload;
    },
    enderecoDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload;
    },

    // Reset
    enderecoReset: () => initialState,
  },
});

/* ------------- Exports ------------- */

export const {
  enderecoRequest,
  enderecoAllRequest,
  enderecoAllByPersonalIdRequest,
  enderecoUpdateRequest,
  enderecoDeleteRequest,
  enderecoSuccess,
  enderecoAllSuccess,
  enderecoUpdateSuccess,
  enderecoDeleteSuccess,
  enderecoFailure,
  enderecoReset,
  enderecoAllFailure,
  enderecoUpdateFailure,
  enderecoDeleteFailure
} = enderecoSlice.actions;

// Aliases para manter compatibilidade se necessário nos Sagas
export const EnderecoActions = enderecoSlice.actions;

export default enderecoSlice.reducer;

export const EnderecoTypes = {
  ENDERECO_REQUEST: enderecoSlice.actions.enderecoRequest,
  ENDERECO_ALL_REQUEST: enderecoSlice.actions.enderecoAllRequest,
  ENDERECO_ALL_BY_PERSONAL_ID_REQUEST: enderecoSlice.actions.enderecoAllByPersonalIdRequest,
  ENDERECO_UPDATE_REQUEST: enderecoSlice.actions.enderecoUpdateRequest,
  ENDERECO_DELETE_REQUEST: enderecoSlice.actions.enderecoDeleteRequest,

  ENDERECO_SUCCESS: enderecoSlice.actions.enderecoSuccess,
  ENDERECO_ALL_SUCCESS: enderecoSlice.actions.enderecoAllSuccess,
  ENDERECO_UPDATE_SUCCESS: enderecoSlice.actions.enderecoUpdateSuccess,
  ENDERECO_DELETE_SUCCESS: enderecoSlice.actions.enderecoDeleteSuccess,

  ENDERECO_FAILURE: enderecoSlice.actions.enderecoFailure,
  ENDERECO_ALL_FAILURE: enderecoSlice.actions.enderecoAllFailure,
  ENDERECO_UPDATE_FAILURE: enderecoSlice.actions.enderecoUpdateFailure,
  ENDERECO_DELETE_FAILURE: enderecoSlice.actions.enderecoDeleteFailure,
  ENDERECO_RESET: enderecoSlice.actions.enderecoReset,
}