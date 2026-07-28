import { useState } from 'react';
import { Link } from 'react-router';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { BASE_URL } from '../utils/constants';
import { renderContentWithMentions } from '../utils/mentions.jsx';
import { timeAgo } from '../utils/timeAgo';

const PostCard = ({ post, onDeleted }) => {
  const currentUser = useSelector((store) => store.user);
  const author = post.authorId || {};
  const [likesCount, setLikesCount] = useState(post.likes?.length || 0);
  const [isLiked, setIsLiked] = useState(
    post.likes?.includes(currentUser?._id) || false
  );
  const [deleting, setDeleting] = useState(false);

  const handleLike = async () => {
    const prevLiked = isLiked;
    const prevCount = likesCount;
    setIsLiked(!prevLiked);
    setLikesCount(prevLiked ? prevCount - 1 : prevCount + 1);
    try {
      const res = await axios.post(
        BASE_URL + `/post/${post._id}/like`,
        {},
        { withCredentials: true }
      );
      setLikesCount(res.data.likesCount);
    } catch (err) {
      setIsLiked(prevLiked);
      setLikesCount(prevCount);
      console.error(err);
    }
  };

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await axios.delete(BASE_URL + `/post/${post._id}`, {
        withCredentials: true,
      });
      onDeleted(post._id);
    } catch (err) {
      console.error(err);
      setDeleting(false);
    }
  };

  const isAuthor = currentUser?._id === author._id;

  return (
    <div className="card bg-base-300 shadow-xl">
      <div className="card-body">
        <div className="flex items-center gap-3">
          <div className="w-10 rounded-full overflow-hidden shrink-0">
            <img src={author.photoUrl} alt={author.username} />
          </div>
          <div>
            <p className="font-semibold">
              {author.firstName} {author.lastName}
            </p>
            <div className="flex items-center gap-2 text-sm opacity-70">
              {author.username && (
                <Link to={'/u/' + author.username} className="hover:underline">
                  @{author.username}
                </Link>
              )}
              {post.createdAt && (
                <>
                  {author.username && <span>·</span>}
                  <span>{timeAgo(post.createdAt)}</span>
                </>
              )}
            </div>
          </div>
        </div>
        <p className="whitespace-pre-wrap">
          {renderContentWithMentions(post.content)}
        </p>
        {post.imageUrl && (
          <img
            src={post.imageUrl}
            alt=""
            className="rounded-lg max-h-96 object-cover"
          />
        )}
        <div className="card-actions items-center gap-4 mt-2">
          <button
            onClick={handleLike}
            className={`btn btn-sm ${isLiked ? 'btn-primary' : 'btn-outline'}`}
          >
            {isLiked ? '♥' : '♡'} {likesCount}
          </button>
          <Link to={'/post/' + post._id} className="btn btn-sm btn-ghost">
            Comments
          </Link>
          {isAuthor && (
            <button
              onClick={handleDelete}
              disabled={deleting}
              className="btn btn-sm btn-ghost text-error ml-auto"
            >
              Delete
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostCard;
