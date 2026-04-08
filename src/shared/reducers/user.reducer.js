import { createSlice } from '@reduxjs/toolkit';

/* ------------- Initial State ------------- */
const initialState = {
  fetchingAll: false,
  fetchingOne: false,
  updating: false,
  deleting: false,
  user: null,
  userList: [],
  errorAll: null,
  errorOne: null,
  errorUpdating: null,
  errorDeleting: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    // Requests
    userAllRequest: (state, action) => {
      state.fetchingAll = true;
      state.userList = [];
    },
    userRequest: (state, action) => {
      state.fetchingOne = true;
      state.user = null;
    },
    userUpdateRequest: (state, action) => {
      state.updating = true;
    },
    userDeleteRequest: (state, action) => {
      state.deleting = true;
    },

    // Successes
    userAllSuccess: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = null;
      state.userList = action.payload.userList;
    },
    userSuccess: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = null;
      state.user = action.payload.user;
    },
    userUpdateSuccess: (state, action) => {
      state.updating = false;
      state.errorUpdating = null;
      state.user = action.payload.user;
    },
    userDeleteSuccess: (state) => {
      state.deleting = false;
      state.errorDeleting = null;
      state.user = null;
    },

    // Failures
    userAllFailure: (state, action) => {
      state.fetchingAll = false;
      state.errorAll = action.payload.error;
      state.userList = [];
    },
    userFailure: (state, action) => {
      state.fetchingOne = false;
      state.errorOne = action.payload.error;
      state.user = null;
    },
    userUpdateFailure: (state, action) => {
      state.updating = false;
      state.errorUpdating = action.payload.error;
    },
    userDeleteFailure: (state, action) => {
      state.deleting = false;
      state.errorDeleting = action.payload.error;
    },
  },
});

/* ------------- Export Actions & Reducer ------------- */

export const {
  userAllRequest,
  userRequest,
  userUpdateRequest,
  userDeleteRequest,
  userAllSuccess,
  userSuccess,
  userUpdateSuccess,
  userDeleteSuccess,
  userAllFailure,
  userFailure,
  userUpdateFailure,
  userDeleteFailure,
} = userSlice.actions;

export default userSlice.reducer;
