import { BrowserRouter, Routes, Route } from 'react-router';

import Login from './components/Login.jsx';
import Profile from './components/Profile.jsx';
import Feed from './components/Feed.jsx';
import Connections from './components/Connections.jsx';
import Discover from './components/Discover.jsx';
import UserProfile from './components/UserProfile.jsx';
import PostDetail from './components/PostDetail.jsx';
import { Provider } from 'react-redux';
import appStore from './utils/appStore.js';
import Body from './components/Body.jsx';
import Chat from './components/Chat.jsx';

const App = () => {
  return (
    <Provider store={appStore}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Body />}>
            <Route index element={<Feed />} />
            <Route path="login" element={<Login />} />
            <Route path="discover" element={<Discover />} />
            <Route path="connections" element={<Connections />} />
            <Route path="profile" element={<Profile />} />
            <Route path="u/:username" element={<UserProfile />} />
            <Route path="post/:postId" element={<PostDetail />} />
            <Route path="chat/:targetId" element={<Chat />}></Route>
          </Route>
        </Routes>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
