import { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { addUser } from '../utils/userSlice';
import { useNavigate } from 'react-router';
import { BASE_URL } from '../utils/constants';
import { FIELD_LIMITS } from '../utils/fieldLimits';
import CharCounter from './CharCounter';

const FEATURES = [
  {
    title: 'Share your world',
    desc: 'Post updates, photos, and moments to your feed.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
        <rect x="3.5" y="4.5" width="17" height="6" rx="1.5" />
        <rect x="3.5" y="13.5" width="17" height="6" rx="1.5" />
      </svg>
    ),
  },
  {
    title: 'Discover people',
    desc: 'Find and connect with people who match your vibe.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
        <circle cx="12" cy="12" r="8.5" />
        <path d="M15.5 8.5 13 13l-4.5 2.5L11 11l4.5-2.5Z" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: 'Chat in real time',
    desc: 'Message your connections the moment inspiration strikes.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
        <path
          d="M4 12c0-4.14 3.36-7.5 7.5-7.5S19 7.86 19 12s-3.36 7.5-7.5 7.5c-1.2 0-2.32-.28-3.32-.78L4 20l1.32-3.68A7.44 7.44 0 0 1 4 12Z"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: 'Grow your circle',
    desc: 'Send and accept connection requests to build your network.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" strokeWidth="1.8" stroke="currentColor" className="w-5 h-5">
        <circle cx="8.5" cy="9" r="3" />
        <circle cx="16" cy="10.5" r="2.5" />
        <path d="M3.5 19c.5-3 2.5-4.7 5-4.7s4.5 1.7 5 4.7" strokeLinecap="round" />
        <path d="M14 19c.35-2.1 1.7-3.4 3.2-3.4S19.9 16.9 20.3 19" strokeLinecap="round" />
      </svg>
    ),
  },
];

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

  const switchMode = (toLogin) => {
    if (toLogin === isLoginForm) return;
    setIsLoginForm(toLogin);
    setConfirmPassword('');
    setError('');
  };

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
    <div className="flex-1 grid lg:grid-cols-2">
      {/* Marketing / brand panel */}
      <div className="relative hidden lg:flex flex-col justify-center overflow-hidden bg-neutral text-neutral-content px-16">
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 right-0 w-[28rem] h-[28rem] rounded-full bg-secondary/30 blur-3xl" />
        <div className="pointer-events-none absolute top-1/3 right-10 w-40 h-40 rounded-full bg-accent/30 blur-3xl" />

        <div className="relative z-10 max-w-md">
          <span className="text-4xl font-black tracking-tight">
            Social<span className="text-primary">Hub</span>
          </span>
          <h1 className="mt-6 text-3xl font-bold leading-tight">
            Where your circle actually shows up.
          </h1>
          <p className="mt-4 opacity-80">
            Share posts, discover new people, and chat in real time — all in
            one place built for real connection.
          </p>

          <ul className="mt-10 space-y-5">
            {FEATURES.map((f) => (
              <li key={f.title} className="flex items-start gap-3">
                <span className="flex-none grid place-items-center w-9 h-9 rounded-full bg-primary/20 text-primary">
                  {f.icon}
                </span>
                <div>
                  <p className="font-semibold">{f.title}</p>
                  <p className="text-sm opacity-70">{f.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Auth panel */}
      <div className="flex flex-col justify-center items-center px-4 py-10">
        <div className="lg:hidden text-center mb-8">
          <span className="text-2xl font-black tracking-tight">
            Social<span className="text-primary">Hub</span>
          </span>
          <p className="mt-2 text-sm opacity-70 max-w-xs mx-auto">
            Share, discover, and chat with your people — all in one place.
          </p>
        </div>

        <form
          className="card w-full max-w-md bg-base-200 text-base-content shadow-xl border border-base-300/60"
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
            <div className="tabs tabs-boxed bg-base-300/60 p-1">
              <a
                className={`tab ${isLoginForm ? 'tab-active' : ''}`}
                onClick={() => switchMode(true)}
              >
                Login
              </a>
              <a
                className={`tab ${!isLoginForm ? 'tab-active' : ''}`}
                onClick={() => switchMode(false)}
              >
                Sign Up
              </a>
            </div>

            <h2 className="card-title mt-3">
              {isLoginForm ? 'Welcome back' : 'Create your account'}
            </h2>
            <p className="text-sm opacity-70 -mt-2">
              {isLoginForm
                ? 'Log in to catch up with your connections.'
                : 'Join SocialHub in less than a minute.'}
            </p>

            {!isLoginForm && (
              <div className="grid grid-cols-2 gap-3 w-full max-w-xs">
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text">First name</span>
                  </div>
                  <input
                    type="text"
                    placeholder="First name"
                    className="input input-bordered w-full"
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
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text">Last name</span>
                  </div>
                  <input
                    type="text"
                    placeholder="Last name"
                    className="input input-bordered w-full"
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
                <label className="form-control w-full col-span-2">
                  <div className="label">
                    <span className="label-text">Username</span>
                  </div>
                  <input
                    type="text"
                    placeholder="unique_username"
                    className="input input-bordered w-full"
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
              </div>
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
            {error && <p className="text-error text-sm">{error}</p>}
            <div className="card-actions w-full max-w-xs mt-4">
              <button type="submit" className="btn btn-primary w-full">
                {isLoginForm ? 'Login' : 'Sign Up'}
              </button>
            </div>
            <p className="text-sm opacity-70 mt-2">
              {isLoginForm ? "New here? " : 'Already a member? '}
              <span
                onClick={() => switchMode(!isLoginForm)}
                className="link link-primary font-medium"
              >
                {isLoginForm ? 'Create an account' : 'Log in'}
              </span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
