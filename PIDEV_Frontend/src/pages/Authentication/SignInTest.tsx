import { useRef, useState, useEffect, SetStateAction } from 'react'
import { useNavigate, Link } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import { selectCurrentUsername, setCredentials } from '../../ApiSlices/authSlice';
import { useLoginMutation } from '../../ApiSlices/authApiSlice';
import * as React from 'react';

const Login = () => {
  const userRef = useRef();
  const errRef = useRef();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errMsg, setErrMsg] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');


  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => {
    // @ts-ignore
    userRef.current.focus();
  }, []);

  useEffect(() => {
    setErrMsg('');
  }, [email, password]);


  const handleSubmit = async (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    try {
      const { accessToken, username, role } = await login({ email, password }).unwrap();
      dispatch(setCredentials({ accessToken, username, role }));
      setEmail('');
      setPassword('');
      const successMessageText = role === 'admin' ? 'Welcome back Admin' : 'Login successful!';
      setSuccessMessage(successMessageText);
      setTimeout(() => {
        setSuccessMessage('');
        navigate(role === 'admin' ? '/chart' : '/ProfileTest');
      }, 3000);
    } catch (err) {
      if (!err.status) {
        setErrMsg('No Server Response');
      } else if (err.status === 400) {
        setErrMsg('Missing Username or Password');
      } else if (err.status === 401) {
        setErrMsg('Unauthorized');
      } else {
        setErrMsg(err.data?.message);
      }
      errRef.current.focus();
    }
  };

  const handleUserInput = (e: { target: { value: SetStateAction<string> } }) => setEmail(e.target.value)
  const handlePwdInput = (e: { target: { value: SetStateAction<string>; }; }) => setPassword(e.target.value)

  const errClass = errMsg ? "errmsg" : "offscreen"

  if (isLoading) return <p>Loading...</p>

  const content = (
    <section className="public">
      <header>
        <h1>Employee Login</h1>
      </header>
      <main className="login">
        <p ref={errRef} className={errClass} aria-live="assertive">{errMsg}</p>

        <form className="form" onSubmit={handleSubmit}>
          <label htmlFor="email">Email:</label>
          <input
            className="form__input"
            type="email"
            id="email"
            ref={userRef}
            value={email}
            onChange={handleUserInput}
            autoComplete="off"
            required
          />

          <label htmlFor="password">Password:</label>
          <input
            className="form__input"
            type="password"
            id="password"
            onChange={handlePwdInput}
            value={password}
            required
          />
          <button>Sign In</button>
        </form>
        {successMessage && (
          <div
            className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 z-50"
            onClick={() => setSuccessMessage('')} // Dismiss success message on click
          >
            <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg relative z-50"
                 role="alert">
              <strong className="font-bold">Success!</strong>
              <span className="block sm:inline"> {successMessage}</span>
            </div>
          </div>
        )}

        {errorMessage && (
          <div
            className="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-75 z-50"
            onClick={() => setErrorMessage('')}
          >
            <div className="bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg relative z-50"
                 role="alert">
              <strong className="font-bold">Error!</strong>
              <span className="block sm:inline"> {errorMessage}</span>
            </div>
          </div>
        )}
      </main>
      <footer>
        <Link to="/">Back to Home</Link>
      </footer>
    </section>
  )

  return content
}
export default Login