import axios from 'axios';
import { BASE_URL } from '../utils/constants';
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  addFeedData,
  appendFeedData,
  addPostToFeed,
  removePostFromFeed,
} from '../utils/feedSlice';
import PostCard from './PostCard';
import CreatePost from './CreatePost';

const PAGE_SIZE = 10;

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store) => store.feed);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  const getFeed = async (pageNum) => {
    const res = await axios.get(BASE_URL + '/feed', {
      params: { page: pageNum, limit: PAGE_SIZE },
      withCredentials: true,
    });
    if (pageNum === 1) dispatch(addFeedData(res.data.posts));
    else dispatch(appendFeedData(res.data.posts));
    setHasMore(res.data.posts.length === PAGE_SIZE);
  };

  useEffect(() => {
    getFeed(1).catch((err) => console.error(err));
  }, []);

  const loadMore = async () => {
    setLoadingMore(true);
    try {
      const nextPage = page + 1;
      await getFeed(nextPage);
      setPage(nextPage);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingMore(false);
    }
  };

  if (!feed) return;

  return (
    <div className="flex flex-col gap-6 my-10 mx-auto w-full max-w-xl px-4">
      <CreatePost onPostCreated={(post) => dispatch(addPostToFeed(post))} />
      {feed.length === 0 ? (
        <div className="flex flex-col gap-4 items-center my-10 text-2xl text-base-content font-bold text-center">
          <h1>No posts yet</h1>
          <p className="text-xl font-normal">
            Be the first to share something, or check back soon.
          </p>
        </div>
      ) : (
        feed.map((post) => (
          <PostCard
            key={post._id}
            post={post}
            onDeleted={(postId) => dispatch(removePostFromFeed(postId))}
          />
        ))
      )}
      {hasMore && feed.length > 0 && (
        <button
          onClick={loadMore}
          disabled={loadingMore}
          className="btn btn-outline mx-auto"
        >
          {loadingMore ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  );
};

export default Feed;
