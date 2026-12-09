import { useState } from 'react';
import { api } from '../services/api';

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      const user = await api.login({ email, password });
      onLogin(user);
      window.location.hash = '#/dashboard';
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-decoration"><span>✳</span><span>GOOD TO HAVE YOU BACK</span></div>
      <section className="auth-card">
        <div className="section-eyebrow">PICK UP WHERE YOU LEFT OFF</div>
        <h1>Welcome back</h1>
        <p className="auth-intro">Your next lesson is waiting for you.</p>
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <form className="form-stack" onSubmit={submit}>
          <label>Email address<input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength="254" placeholder="you@example.com" /></label>
          <label>Password<input type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} required maxLength="128" placeholder="Your password" /></label>
          <button className="button button-wide" type="submit" disabled={busy}>{busy ? 'Logging in…' : 'Log in'} <span aria-hidden="true">→</span></button>
        </form>
        <p className="auth-switch">New to Learnly? <a href="#/register">Create an account</a></p>
      </section>
    </main>
  );
}
