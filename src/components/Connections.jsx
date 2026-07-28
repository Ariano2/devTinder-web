import axios from 'axios';
import { BASE_URL } from '../utils/constants';
import { useEffect, useState } from 'react';
import {
  setFollowers,
  setFollowing,
  addFollowingUser,
  removeFollowingUser,
} from '../utils/connectionSlice';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router';
import UserCard from './UserCard';

const Connections = () => {
  const dispatch = useDispatch();
  const { followers, following } = useSelector((store) => store.connections);
  const [activeTab, setActiveTab] = useState('following');

  useEffect(() => {
    axios
      .get(BASE_URL + '/follow/followers', { withCredentials: true })
      .then((res) => dispatch(setFollowers(res.data.followers)))
      .catch((err) => console.error(err));
    axios
      .get(BASE_URL + '/follow/following', { withCredentials: true })
      .then((res) => dispatch(setFollowing(res.data.following)))
      .catch((err) => console.error(err));
  }, []);

  const handleUnfollow = async (userId) => {
    try {
      await axios.delete(BASE_URL + '/follow/' + userId, {
        withCredentials: true,
      });
      dispatch(removeFollowingUser(userId));
    } catch (err) {
      console.error(err);
    }
  };

  const handleFollowBack = async (targetUser) => {
    try {
      await axios.post(
        BASE_URL + '/follow/' + targetUser._id,
        {},
        { withCredentials: true }
      );
      dispatch(addFollowingUser(targetUser));
    } catch (err) {
      console.error(err);
    }
  };

  if (!followers || !following) return;

  const followingIds = new Set(following.map((u) => u._id));
  const followerIds = new Set(followers.map((u) => u._id));
  const isMutual = (id) => followingIds.has(id) && followerIds.has(id);
  const list = activeTab === 'following' ? following : followers;

  return (
    <div className="flex flex-col items-center gap-6 my-10">
      <div role="tablist" className="tabs tabs-boxed">
        <a
          role="tab"
          className={`tab ${activeTab === 'following' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('following')}
        >
          Following ({following.length})
        </a>
        <a
          role="tab"
          className={`tab ${activeTab === 'followers' ? 'tab-active' : ''}`}
          onClick={() => setActiveTab('followers')}
        >
          Followers ({followers.length})
        </a>
      </div>
      {list.length === 0 ? (
        <div className="flex flex-col gap-4 items-center my-10 text-2xl font-bold text-center mx-10">
          <h1>
            {activeTab === 'following'
              ? "You aren't following anyone yet"
              : 'No followers yet'}
          </h1>
          <p className="text-xl font-normal">
            {activeTab === 'following' ? (
              <>
                Head over to{' '}
                <Link to="/discover" className="link">
                  Discover
                </Link>{' '}
                to find people to follow
              </>
            ) : (
              'Share your profile to get followers'
            )}
          </p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-6 justify-center max-w-4xl px-4">
          {list.map((u) => (
            <UserCard
              key={u._id}
              user={u}
              actions={
                activeTab === 'following' ? (
                  <>
                    <button
                      onClick={() => handleUnfollow(u._id)}
                      className="btn btn-secondary btn-sm"
                    >
                      Unfollow
                    </button>
                    {isMutual(u._id) && (
                      <Link to={'/chat/' + u._id} state={{ targetUser: u }}>
                        <button className="btn btn-primary btn-sm">
                          Chat
                        </button>
                      </Link>
                    )}
                  </>
                ) : (
                  <>
                    {!followingIds.has(u._id) && (
                      <button
                        onClick={() => handleFollowBack(u)}
                        className="btn btn-primary btn-sm"
                      >
                        Follow Back
                      </button>
                    )}
                    {isMutual(u._id) && (
                      <Link to={'/chat/' + u._id} state={{ targetUser: u }}>
                        <button className="btn btn-primary btn-sm">
                          Chat
                        </button>
                      </Link>
                    )}
                  </>
                )
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Connections;
