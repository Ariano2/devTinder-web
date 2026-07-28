import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { BASE_URL } from '../utils/constants';

const UserProfile = () => {
  const { username } = useParams();
  const currentUser = useSelector((store) => store.user);
  const [profileUser, setProfileUser] = useState(null);
  const [isFollowing, setIsFollowing] = useState(false);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    setProfileUser(null);
    setNotFound(false);
    axios
      .get(BASE_URL + '/user/' + username, { withCredentials: true })
      .then((res) => setProfileUser(res.data.user))
      .catch(() => setNotFound(true));
  }, [username]);

  useEffect(() => {
    if (!profileUser) return;
    axios
      .get(BASE_URL + '/follow/following', { withCredentials: true })
      .then((res) => {
        setIsFollowing(
          res.data.following.some((u) => u._id === profileUser._id)
        );
      })
      .catch((err) => console.error(err));
  }, [profileUser]);

  const handleToggleFollow = async () => {
    const wasFollowing = isFollowing;
    setIsFollowing(!wasFollowing);
    try {
      if (wasFollowing) {
        await axios.delete(BASE_URL + '/follow/' + profileUser._id, {
          withCredentials: true,
        });
      } else {
        await axios.post(
          BASE_URL + '/follow/' + profileUser._id,
          {},
          { withCredentials: true }
        );
      }
    } catch (err) {
      setIsFollowing(wasFollowing);
      console.error(err);
    }
  };

  if (notFound) {
    return (
      <div className="flex justify-center my-10 text-2xl font-bold">
        <h1>User not found</h1>
      </div>
    );
  }
  if (!profileUser) return;

  const isOwnProfile = currentUser?._id === profileUser._id;

  return (
    <div className="flex flex-col items-center gap-4 my-10">
      <div className="w-24 rounded-full overflow-hidden">
        <img src={profileUser.photoUrl} alt={profileUser.username} />
      </div>
      <h2 className="text-2xl font-bold">
        {profileUser.firstName} {profileUser.lastName}
      </h2>
      <p className="opacity-70">@{profileUser.username}</p>
      {profileUser.about && (
        <p className="max-w-md text-center">{profileUser.about}</p>
      )}
      {!isOwnProfile && (
        <button
          onClick={handleToggleFollow}
          className={`btn ${isFollowing ? 'btn-outline' : 'btn-primary'}`}
        >
          {isFollowing ? 'Unfollow' : 'Follow'}
        </button>
      )}
    </div>
  );
};

export default UserProfile;
