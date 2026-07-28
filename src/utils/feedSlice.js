import { createSlice } from '@reduxjs/toolkit';

const feedSlice = createSlice({
  name: 'feed',
  initialState: null,
  reducers: {
    addFeedData: (state, action) => action.payload,
    appendFeedData: (state, action) => (state || []).concat(action.payload),
    addPostToFeed: (state, action) => [action.payload, ...(state || [])],
    removePostFromFeed: (state, action) =>
      (state || []).filter((post) => post._id !== action.payload),
    clearFeed: () => null,
  },
});

export default feedSlice.reducer;

export const {
  addFeedData,
  appendFeedData,
  addPostToFeed,
  removePostFromFeed,
  clearFeed,
} = feedSlice.actions;
