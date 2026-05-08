import { createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  loaded: false,
  error: null,
};

const customers = createSlice({
  name: 'customers',
  initialState,
  reducers: {
    // saga-driven actions
    loadRequested(state)        { state.error = null; },
    loadSucceeded(state, action) {
      state.list   = action.payload;
      state.loaded = true;
    },
    loadFailed(state, action)   { state.error = action.payload; },
    persistRequested()           { /* picked up by saga */ },
    clearStorageRequested()     { /* picked up by saga */ },
    clearStorageSucceeded(state){
      state.list   = [];
      state.loaded = true;
    },

    // synchronous mutations
    customerAdded: {
      prepare(payload) {
        return { payload: { id: nanoid(), createdAt: Date.now(), ...payload } };
      },
      reducer(state, action) { state.list.push(action.payload); },
    },
    customerUpdated(state, action) {
      const idx = state.list.findIndex((c) => c.id === action.payload.id);
      if (idx !== -1) state.list[idx] = { ...state.list[idx], ...action.payload };
    },
    customerRemoved(state, action) {
      state.list = state.list.filter((c) => c.id !== action.payload);
    },
  },
});

export const {
  loadRequested,
  loadSucceeded,
  loadFailed,
  persistRequested,
  clearStorageRequested,
  clearStorageSucceeded,
  customerAdded,
  customerUpdated,
  customerRemoved,
} = customers.actions;

// ---- selectors ----
export const selectCustomers       = (state) => state.customers.list;
export const selectRegions         = (state) => [
  ...new Set(state.customers.list.map((c) => c.region).filter(Boolean)),
].sort();
export const selectCustomersByRegion = (region) => (state) =>
  state.customers.list.filter((c) => c.region === region);
export const selectCustomerById     = (id) => (state) =>
  state.customers.list.find((c) => c.id === id);

export default customers.reducer;
