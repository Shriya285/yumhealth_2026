import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import './Login.css';

const Login_1 = () => {
  const [isLogin, setIsLogin] = useState(true); // one component, two modes
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, signup, error, clearError, currentUser } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    // If user is already logged in, redirect to home
    if (currentUser) navigate('/');
  }, [currentUser, navigate]);

  // The browser checks "required", the email format and the length before this runs
  const handleSubmit = async (event) => {
    event.preventDefault();
    const success = isLogin ? await login(email, password) : await signup(name, email, password);
    if (success) navigate('/');
  };

  const switchMode = () => {
    clearError();
    setIsLogin(!isLogin);
  };

  return (
    <div className='container page'>
      <div className='surface auth-card'>
        <h1>{isLogin ? 'Log in' : 'Sign up'}</h1>

        {error && <p className='auth-message' role='alert'>{error}</p>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <label>
              <span className='field-label'>Name</span>
              <input className='field' type='text' autoComplete='name' required
                value={name} onChange={(e) => setName(e.target.value)} />
            </label>
          )}
          <label>
            <span className='field-label'>Email</span>
            <input className='field' type='email' autoComplete='email' required
              value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label>
            <span className='field-label'>Password</span>
            <input className='field' type='password' required minLength={6}
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <button type='submit' className='btn-brand'>{isLogin ? 'Log in' : 'Sign up'}</button>
        </form>

        <p className='auth-switch'>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button type='button' onClick={switchMode}>{isLogin ? 'Sign up' : 'Log in'}</button>
        </p>
      </div>
    </div>
  );
};

export default Login_1;
