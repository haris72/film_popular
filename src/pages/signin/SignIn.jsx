import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import axios from 'axios';

function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, toggleError] = useState(false);
  const { login } = useContext(AuthContext);

  async function handleSubmit(e) {
    e.preventDefault();
    toggleError(false);

    try {
      const result = await axios.post('http://localhost:3000/login', {
        email: email,
        password: password,
      });

      console.log(result.data);
      login(result.data.accessToken);
    } catch(e) {
      console.error(e);
      toggleError(true);
    }
  }

  return (
      <>
        <h1>Sign in</h1>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ab alias cum debitis dolor dolore fuga id molestias
          qui quo unde?</p>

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

          {error && <p className="error">The email/password combination is incorrect</p>}

          <button type="submit" className="form-button">
            Sign in
          </button>
        </form>

        <p>Don&apos;t have an account yet? <Link to="/signup">Sign up</Link> first.</p>
        <p>Back to the <Link to="/">homepage</Link></p>
      </>
  );
}

export default SignIn;