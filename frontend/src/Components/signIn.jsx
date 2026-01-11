import React from 'react';
import { Link } from 'react-router-dom';  

const SignInPage = () => {
  return (
    <div>
      <h2>Sign In</h2>
      <form>
        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />
        <button type="submit">Sign In</button>
      </form>
      <p>Don't have an account? <Link to="/register">Register here</Link></p>
    </div>
  );
};

export default SignInPage;
