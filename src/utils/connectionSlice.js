import { createSlice } from '@reduxjs/toolkit';

const initialState = { followers: null, following: null };

const connectionSlice = createSlice({
  name: 'connections',
  initialState,
  reducers: {
    setFollowers: (state, action) => {
      state.followers = action.payload;
    },
    setFollowing: (state, action) => {
      state.following = action.payload;
    },
    addFollowingUser: (state, action) => {
      state.following = state.following
        ? [...state.following, action.payload]
        : [action.payload];
    },
    removeFollowingUser: (state, action) => {
      state.following = (state.following || []).filter(
        (u) => u._id !== action.payload
      );
    },
    removeConnections: () => initialState,
  },
});

export const {
  setFollowers,
  setFollowing,
  addFollowingUser,
  removeFollowingUser,
  removeConnections,
} = connectionSlice.actions;

export default connectionSlice.reducer;
