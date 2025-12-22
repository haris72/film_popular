import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function SignUp() {
  // Form state
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  // UI state
  const [error, toggleError] = useState(false);
  const [loading, toggleLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    toggleError(false);
    toggleLoading(true);

    try {
      await axios.post('http://localhost:3000/register', {
        email: email,
        password: password,
        username: username,
      });

      // Note: because we are not using an axios CancelToken, you may see a memory-leak warning.
      // See the bonus branch for an example implementation.

      // If everything went well, navigate to the sign-in page
      navigate('/signin');
    } catch(e) {
      console.error(e);
      toggleError(true);
    }

    toggleLoading(false);
  }

  return (
      <>
        <h1>Sign up</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Aspernatur atque consectetur, dolore eaque eligendi
          harum, numquam, placeat quisquam repellat rerum suscipit ullam vitae. A ab ad assumenda, consequuntur deserunt
          doloremque ea eveniet facere fuga illum in numquam quia reiciendis rem sequi tenetur veniam?
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email-field">
            Email address:
            <input
                type="email"
                id="email-field"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <label htmlFor="username-field">
            Username:
            <input
                type="text"
                id="username-field"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label htmlFor="password-field">
            Password:
            <input
                type="password"
                id="password-field"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && <p className="error">This account already exists. Please try another email address.</p>}

          <button
              type="submit"
              className="form-button"
              disabled={loading}
          >
            Sign up
          </button>
        </form>

        <p>Already have an account? You can <Link to="/signin">sign in here</Link>.</p>
        <p>Back to the <Link to="/">homepage</Link></p>
      </>
  );
}

export default SignUp;