import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import axios from 'axios';
import { BASE_URL } from '../utils/constants';
import UserCard from './UserCard';

const PAGE_SIZE = 10;

const Discover = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState(null);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [followedIds, setFollowedIds] = useState(new Set());

  const loadUsers = async (pageNum) => {
    const res = await axios.get(BASE_URL + '/user/discover', {
      params: { page: pageNum, limit: PAGE_SIZE },
      withCredentials: true,
    });
    setUsers((prev) =>
      pageNum === 1 ? res.data.users : [...(prev || []), ...res.data.users]
    );
    setHasMore(res.data.users.length === PAGE_SIZE);
  };

  useEffect(() => {
    loadUsers(1).catch((err) => console.error(err));
  }, []);

  const loadMore = async () => {
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      await loadUsers(nextPage);
      setPage(nextPage);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleFollow = async (userId) => {
    setFollowedIds((prev) => new Set(prev).add(userId));
    try {
      await axios.post(
        BASE_URL + '/follow/' + userId,
        {},
        { withCredentials: true }
      );
    } catch (err) {
      console.error(err);
      setFollowedIds((prev) => {
        const next = new Set(prev);
        next.delete(userId);
        return next;
      });
    }
  };

  if (!users) return;

  return (
    <div className="flex flex-col items-center gap-8 my-10 px-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold">Discover people</h1>
        <p className="opacity-70">Find people to follow</p>
      </div>
      {users.length === 0 ? (
        <p>No new people to discover right now.</p>
      ) : (
        <div className="flex flex-wrap gap-6 justify-center max-w-4xl">
          {users.map((u) => (
            <UserCard
              key={u._id}
              user={u}
              actions={
                followedIds.has(u._id) ? (
                  <span className="btn btn-disabled btn-sm">Following</span>
                ) : (
                  <button
                    onClick={() => handleFollow(u._id)}
                    className="btn btn-primary btn-sm"
                  >
                    Follow
                  </button>
                )
              }
            />
          ))}
        </div>
      )}
      {hasMore && users.length > 0 && (
        <button
          onClick={loadMore}
          disabled={loadingMore}
          className="btn btn-outline"
        >
          {loadingMore ? 'Loading...' : 'Load More'}
        </button>
      )}
      <button onClick={() => navigate('/')} className="btn btn-ghost">
        Back to Feed
      </button>
    </div>
  );
};

export default Discover;
