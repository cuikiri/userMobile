import { loadMoreDataWhenScrolled } from '@/shared/util/pagination-utils';
import { parseHeaderForLinks } from '@/shared/util/url-utils';
import { createSlice } from '@reduxjs/toolkit';

const INITIAL_STATE = {
  fetchingOne: false,
  fetchingAll: false,
  updating: false,
  deleting: false,
  updateSuccess: false,
  raca: { id: undefined },
  racaList: [],
  errorOne: null,
  errorAll: null,
  errorUpdating: null,
  errorDeleting: null,
  links: { next: 0 },
  totalItems: 0,
};

const racaSlice = createSlice({
  name: 'raca',
  initialState: INITIAL_STATE,
  reducers: {
    // Requests
    racaRequest: (state) => {
      state.fetchingOne = true;
      state.errorOne = null;
      state.raca = INITIAL_STATE.raca;
    },
    racaAllRequest: (state, action) => {
      state.fetchingAll = true;
      state.errorAll = null;
    },
    racaUpdateRequest: (state) => {
      state.updateSuccess = false;
      state.updating = true;
    },
    racaDeleteRequest: (state) => {
      state.deleting = true;
    },

    // Success
    racaSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.raca = action.payload;
    },
    racaAllSuccess: (state, action) => {
      const { racaList, headers } = action.payload;
      const links = parseHeaderForLinks(headers.link);
      state.fetchingAll = false;
      state.errorAll = null;
      state.links = links;
      state.totalItems = parseInt(headers['x-total-count'], 10);
      state.racaList = loadMoreDataWhenScrolled(state.racaList, racaList, links);
    },
    racaUpdateSuccess: (state, action) => {
      state.updateSuccess = true;
      state.updating = false;
      state.errorUpdating = null;
      state.raca = action.payload;
    },
    racaDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.raca = INITIAL_STATE.raca;
    },

    // Failure
    racaFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload;
      state.raca = INITIAL_STATE.raca;
    },
    racaAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload;
      state.racaList = [];
    },
    racaUpdateFailure: (state, action) => {
      state.updateSuccess = false;
      state.updating = false;
      state.errorUpdating = action.payload;
    },
    racaDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload;
    },

    // Reset
    racaReset: () => INITIAL_STATE,
  },
});

export const RacaActions = racaSlice.actions;
// Para compatibilidade com as Sagas que usam strings
export const RacaTypes = {
  RACA_REQUEST: racaSlice.actions.racaRequest.type,
  RACA_ALL_REQUEST: racaSlice.actions.racaAllRequest.type,
  // Adicione os outros se necessário
  RACA_UPDATE_REQUEST: racaSlice.actions.racaUpdateRequest.type,
  RACA_DELETE_REQUEST: racaSlice.actions.racaDeleteRequest.type,
  RACA_SUCCESS: racaSlice.actions.racaSuccess.type,
  RACA_ALL_SSUCCESS: racaSlice.actions.racaAllSuccess.type,
  RACA_UPDATE_SUCCESS: racaSlice.actions.racaUpdateSuccess.type,
  RACA_DELETE_SUCCESS: racaSlice.actions.racaDeleteSuccess.type,
  RACA_FAILURE: racaSlice.actions.racaFailure.type,
  RACA_ALL_FAILURE: racaSlice.actions.racaAllFailure.type,
  RACA_UPDATE_FAILURE: racaSlice.actions.racaUpdateFailure.type,
  RACA_DELETE_FAILURE: racaSlice.actions.racaDeleteFailure.type,
  RACA_RESET: racaSlice.actions.racaReset.type,
};
export default racaSlice.reducer;
