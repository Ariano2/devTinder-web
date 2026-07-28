import { useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { BASE_URL } from '../utils/constants';
import { FIELD_LIMITS } from '../utils/fieldLimits';
import CharCounter from './CharCounter';

const CreatePost = ({ onPostCreated }) => {
  const user = useSelector((store) => store.user);
  const [content, setContent] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [error, setError] = useState('');
  const [posting, setPosting] = useState(false);
  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (!trimmed) return;
    setPosting(true);
    setError('');
    try {
      const res = await axios.post(
        BASE_URL + '/post',
        { content: trimmed, imageUrl: imageUrl.trim() || undefined },
        { withCredentials: true }
      );
      onPostCreated({
        ...res.data.post,
        authorId: {
          _id: user._id,
          username: user.username,
          firstName: user.firstName,
          lastName: user.lastName,
          photoUrl: user.photoUrl,
        },
      });
      setContent('');
      setImageUrl('');
    } catch (err) {
      setError(err?.response?.data || 'Could not create post');
    } finally {
      setPosting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="card bg-base-300 p-4 flex flex-col gap-2"
    >
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        onFocus={() => setFocusedField('content')}
        onBlur={() => setFocusedField(null)}
        placeholder="What's happening?"
        maxLength={FIELD_LIMITS.postContent}
        rows={3}
        className="textarea textarea-bordered w-full"
      ></textarea>
      <div className="flex justify-end -mt-1">
        <CharCounter
          value={content}
          max={FIELD_LIMITS.postContent}
          show={focusedField === 'content'}
        />
      </div>
      <input
        type="url"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        onFocus={() => setFocusedField('imageUrl')}
        onBlur={() => setFocusedField(null)}
        placeholder="Image URL (optional)"
        maxLength={FIELD_LIMITS.postImageUrl}
        className="input input-bordered w-full"
      />
      <div className="flex justify-end -mt-1">
        <CharCounter
          value={imageUrl}
          max={FIELD_LIMITS.postImageUrl}
          show={focusedField === 'imageUrl'}
        />
      </div>
      {error && <p className="text-error text-sm">{error}</p>}
      <button
        type="submit"
        disabled={posting || !content.trim()}
        className="btn btn-primary self-end"
      >
        {posting ? 'Posting...' : 'Post'}
      </button>
    </form>
  );
};

export default CreatePost;
