import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';
import feedReducer from './feedSlice';
import connectionsReducer from './connectionSlice';
import themeReducer from './themeSlice';
const appStore = configureStore({
  reducer: {
    user: userReducer,
    feed: feedReducer,
    connections: connectionsReducer,
    theme: themeReducer,
  },
});

export default appStore;
