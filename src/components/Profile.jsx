import { useDispatch, useSelector } from 'react-redux';
import UserCard from './UserCard';
import { useState } from 'react';
import { BASE_URL } from './../utils/constants';
import { FIELD_LIMITS } from '../utils/fieldLimits';
import CharCounter from './CharCounter';
import axios from 'axios';
import { addUser } from '../utils/userSlice';
const Profile = () => {
  const user = useSelector((store) => store.user);
  const [error, setError] = useState();
  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [photoUrl, setPhotoUrl] = useState(user.photoUrl);
  const [about, setAbout] = useState(user?.about || 'This is default About');
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const dispatch = useDispatch();
  const saveProfile = async () => {
    setError();
    try {
      const res = await axios.patch(
        BASE_URL + '/profile/edit',
        { firstName, lastName, photoUrl, about },
        { withCredentials: true }
      );
      dispatch(addUser(res.data.loggedInUser));
      setUpdateSuccess(true);
      setTimeout(() => {
        setUpdateSuccess(false);
      }, 3000);
    } catch (err) {
      setError(err.response.data);
    }
  };
  return (
    user && (
      <>
        {updateSuccess && (
          <div className="toast toast-top toast-center">
            <div className="alert alert-success">
              <span>Profile Updated Successfully</span>
            </div>
          </div>
        )}
        <div className="flex flex-col my-4 gap-5 items-center lg:flex lg:flex-row lg:gap-10 lg:px-[20%] lg:py-10">
          <div className="card-body items-center text-center bg-base-200">
            <h2 className="card-title">Update Profile</h2>
            <p className="opacity-70">@{user.username}</p>
            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text">firstName</span>
              </div>
              <input
                type="text"
                className="input input-bordered w-full max-w-xs"
                maxLength={FIELD_LIMITS.firstName}
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                onFocus={() => setFocusedField('firstName')}
                onBlur={() => setFocusedField(null)}
              />
              <div className="label justify-end py-0">
                <CharCounter
                  value={firstName}
                  max={FIELD_LIMITS.firstName}
                  show={focusedField === 'firstName'}
                />
              </div>
            </label>
            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text">lastName</span>
              </div>
              <input
                type="text"
                className="input input-bordered w-full max-w-xs"
                maxLength={FIELD_LIMITS.lastName}
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                onFocus={() => setFocusedField('lastName')}
                onBlur={() => setFocusedField(null)}
              />
              <div className="label justify-end py-0">
                <CharCounter
                  value={lastName}
                  max={FIELD_LIMITS.lastName}
                  show={focusedField === 'lastName'}
                />
              </div>
            </label>
            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text">
                  photo Url (provide a url to your photo!)
                </span>
              </div>
              <input
                type="url"
                className="input input-bordered w-full max-w-xs"
                maxLength={FIELD_LIMITS.photoUrl}
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                onFocus={() => setFocusedField('photoUrl')}
                onBlur={() => setFocusedField(null)}
              />
              <div className="label justify-end py-0">
                <CharCounter
                  value={photoUrl}
                  max={FIELD_LIMITS.photoUrl}
                  show={focusedField === 'photoUrl'}
                />
              </div>
            </label>
            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text">About</span>
              </div>
              <textarea
                className="textarea textarea-bordered h-24 "
                maxLength={FIELD_LIMITS.about}
                value={about}
                onChange={(e) => {
                  setAbout(e.target.value);
                }}
                onFocus={() => setFocusedField('about')}
                onBlur={() => setFocusedField(null)}
              ></textarea>
              <div className="label justify-end py-0">
                <CharCounter
                  value={about}
                  max={FIELD_LIMITS.about}
                  show={focusedField === 'about'}
                />
              </div>
            </label>
            {error && <p className="text-error">{error}</p>}
            <div className="card-actions justify-end my-4">
              <button
                type="submit"
                onClick={saveProfile}
                className="btn btn-primary"
              >
                Save Profile
              </button>
            </div>
          </div>
          <div className="pointer-events-none">
            <UserCard
              user={{ firstName, lastName, username: user.username, photoUrl, about }}
            />
          </div>
        </div>
      </>
    )
  );
};

export default Profile;
