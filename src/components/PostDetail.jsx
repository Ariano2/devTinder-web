import { useEffect, useState } from 'react';
import { Link, useParams, useNavigate } from 'react-router';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { BASE_URL } from '../utils/constants';
import PostCard from './PostCard';
import { renderContentWithMentions } from '../utils/mentions.jsx';
import { timeAgo } from '../utils/timeAgo';
import { FIELD_LIMITS } from '../utils/fieldLimits';
import CharCounter from './CharCounter';

const PostDetail = () => {
  const { postId } = useParams();
  const navigate = useNavigate();
  const currentUser = useSelector((store) => store.user);
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [error, setError] = useState('');
  const [posting, setPosting] = useState(false);
  const [commentFocused, setCommentFocused] = useState(false);

  useEffect(() => {
    axios
      .get(BASE_URL + '/post/' + postId, { withCredentials: true })
      .then((res) => setPost(res.data.post))
      .catch((err) => console.error(err));
    axios
      .get(BASE_URL + `/post/${postId}/comment`, { withCredentials: true })
      .then((res) => setComments(res.data.comments))
      .catch((err) => console.error(err));
  }, [postId]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;
    setPosting(true);
    setError('');
    try {
      const res = await axios.post(
        BASE_URL + `/post/${postId}/comment`,
        { content: trimmed },
        { withCredentials: true }
      );
      setComments((prev) => [
        ...prev,
        {
          ...res.data.comment,
          authorId: {
            _id: currentUser._id,
            username: currentUser.username,
            firstName: currentUser.firstName,
            lastName: currentUser.lastName,
            photoUrl: currentUser.photoUrl,
          },
        },
      ]);
      setContent('');
    } catch (err) {
      setError(err?.response?.data || 'Could not add comment');
    } finally {
      setPosting(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    try {
      await axios.delete(BASE_URL + '/comment/' + commentId, {
        withCredentials: true,
      });
      setComments((prev) => prev.filter((c) => c._id !== commentId));
    } catch (err) {
      console.error(err);
    }
  };

  if (!post) return;

  return (
    <div className="flex flex-col gap-6 my-10 mx-auto w-full max-w-xl px-4">
      <PostCard post={post} onDeleted={() => navigate('/')} />
      <form
        onSubmit={handleAddComment}
        className="card bg-base-300 p-4 flex flex-col gap-2"
      >
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          onFocus={() => setCommentFocused(true)}
          onBlur={() => setCommentFocused(false)}
          placeholder="Add a comment..."
          maxLength={FIELD_LIMITS.commentContent}
          rows={2}
          className="textarea textarea-bordered w-full"
        ></textarea>
        <div className="flex justify-end -mt-1">
          <CharCounter
            value={content}
            max={FIELD_LIMITS.commentContent}
            show={commentFocused}
          />
        </div>
        {error && <p className="text-error text-sm">{error}</p>}
        <button
          type="submit"
          disabled={posting || !content.trim()}
          className="btn btn-primary btn-sm self-end"
        >
          Comment
        </button>
      </form>
      <div className="flex flex-col gap-4">
        {comments.length === 0 && (
          <p className="text-center opacity-70">No comments yet</p>
        )}
        {comments.map((c) => (
          <div key={c._id} className="card bg-base-200 p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Link
                  to={'/u/' + c.authorId.username}
                  className="font-semibold hover:underline"
                >
                  {c.authorId.firstName} {c.authorId.lastName}
                </Link>
                {c.createdAt && (
                  <span className="text-sm opacity-70">
                    · {timeAgo(c.createdAt)}
                  </span>
                )}
              </div>
              {currentUser?._id === c.authorId._id && (
                <button
                  onClick={() => handleDeleteComment(c._id)}
                  className="btn btn-ghost btn-xs text-error"
                >
                  Delete
                </button>
              )}
            </div>
            <p className="whitespace-pre-wrap">
              {renderContentWithMentions(c.content)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostDetail;
