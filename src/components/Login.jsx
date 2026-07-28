import { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router';
import { BASE_URL } from '../utils/constants';
import { FIELD_LIMITS } from '../utils/fieldLimits';
import CharCounter from './CharCounter';
const Login = () => {
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [username, setUsername] = useState('');
  const [emailId, setEmailId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [focusedField, setFocusedField] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const submitLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + '/login',
        {
          emailId,
          password,
        },
        { withCredentials: true }
      );
      dispatch(addUser(res.data.data));
      navigate('/');
    } catch (err) {
      setError(err?.response?.data || 'ERROR : LOGIN FAILED');
    }
  };
  const submitSignUp = async () => {
    if (password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    try {
      const res = await axios.post(
        BASE_URL + '/signup',
        {
          firstName,
          lastName,
          username,
          emailId,
          password,
        },
        { withCredentials: true }
      );
      dispatch(addUser(res.data.data));
      navigate('/');
    } catch (err) {
      setError(err?.response?.data || 'ERROR : LOGIN FAILED');
    }
  };
  return (
    <div className="mt-auto">
      <form
        className="card mx-auto bg-base-200 text-base-content shadow-xl w-96"
        onSubmit={(e) => {
          e.preventDefault();
          if (isLoginForm) {
            submitLogin();
            return;
          }
          submitSignUp();
        }}
      >
        <div className="card-body items-center text-center">
          <h2 className="card-title">{isLoginForm ? 'Login' : 'Sign Up'}</h2>
          {!isLoginForm && (
            <>
              <label className="form-control w-full max-w-xs">
                <div className="label">
                  <span className="label-text">firstName</span>
                </div>
                <input
                  type="text"
                  placeholder="Your FirstName"
                  className="input input-bordered w-full max-w-xs"
                  required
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
                  placeholder="Your LastName"
                  className="input input-bordered w-full max-w-xs"
                  required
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
                  <span className="label-text">username</span>
                </div>
                <input
                  type="text"
                  placeholder="unique_username"
                  className="input input-bordered w-full max-w-xs"
                  required
                  minLength={3}
                  maxLength={FIELD_LIMITS.username}
                  pattern="[a-zA-Z0-9_]+"
                  title="3-30 characters: letters, numbers, underscores"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  onFocus={() => setFocusedField('username')}
                  onBlur={() => setFocusedField(null)}
                />
                <div className="label justify-end py-0">
                  <CharCounter
                    value={username}
                    max={FIELD_LIMITS.username}
                    show={focusedField === 'username'}
                  />
                </div>
              </label>
            </>
          )}
          <label className="form-control w-full max-w-xs">
            <div className="label">
              <span className="label-text">Email ID</span>
            </div>
            <input
              type="text"
              placeholder="example@gmail.com"
              className="input input-bordered w-full max-w-xs"
              required
              maxLength={FIELD_LIMITS.emailId}
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              onFocus={() => setFocusedField('emailId')}
              onBlur={() => setFocusedField(null)}
            />
            <div className="label justify-end py-0">
              <CharCounter
                value={emailId}
                max={FIELD_LIMITS.emailId}
                show={focusedField === 'emailId'}
              />
            </div>
          </label>
          <label className="my-2 form-control w-full max-w-xs">
            <div className="label">
              <span className="label-text">Password</span>
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password!"
                className="input input-bordered w-full max-w-xs"
                required
                maxLength={FIELD_LIMITS.password}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onFocus={() => setFocusedField('password')}
                onBlur={() => setFocusedField(null)}
              />
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  setShowPassword((pwd) => !pwd);
                }}
                className="absolute right-1 h-full"
              >
                {showPassword ? '🙈' : '🙉'}
              </button>
            </div>
            <div className="label justify-end py-0">
              <CharCounter
                value={password}
                max={FIELD_LIMITS.password}
                show={focusedField === 'password'}
              />
            </div>
          </label>
          {!isLoginForm && (
            <label className="form-control w-full max-w-xs">
              <div className="label">
                <span className="label-text">Confirm Password</span>
              </div>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Re-enter your password!"
                className="input input-bordered w-full max-w-xs"
                required
                maxLength={FIELD_LIMITS.password}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
            </label>
          )}
          {error && <p className="text-error">{error}</p>}
          <div className="card-actions justify-end my-4">
            <button type="submit" className="btn btn-primary">
              {isLoginForm ? 'Login' : 'Sign Up'}
            </button>
          </div>
          <p
            onClick={() => {
              setIsLoginForm(!isLoginForm);
              setConfirmPassword('');
              setError('');
            }}
            className="cursor-pointer hover:text-red-400"
          >
            {isLoginForm ? 'New User? Sign Up' : 'Already a User? Login'}
          </p>
        </div>
      </form>
    </div>
  );
};

export default Login;
