import { useState } from 'react';
import { api } from '../services/api';

export default function Register({ onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  function update(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  }

  async function submit(event) {
    event.preventDefault();
    setError('');
    if (form.password !== form.confirmPassword) {
      setError('Your passwords do not match.');
      return;
    }
    if (form.password.length < 8) {
      setError('Choose a password with at least 8 characters.');
      return;
    }
    setBusy(true);
    try {
      const user = await api.register({ name: form.name, email: form.email, password: form.password });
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
      <div className="auth-decoration"><span>✳</span><span>LEARN SOMETHING NEW</span></div>
      <section className="auth-card">
        <div className="section-eyebrow">A FRESH START</div>
        <h1>Create your account</h1>
        <p className="auth-intro">Your next skill is closer than you think.</p>
        {error && <p className="notice notice-error" role="alert">{error}</p>}
        <form className="form-stack" onSubmit={submit}>
          <label>Full name<input name="name" autoComplete="name" value={form.name} onChange={update} required maxLength="120" placeholder="Your name" /></label>
          <label>Email address<input name="email" type="email" autoComplete="email" value={form.email} onChange={update} required maxLength="254" placeholder="you@example.com" /></label>
          <label>Password<input name="password" type="password" autoComplete="new-password" value={form.password} onChange={update} required minLength="8" maxLength="128" placeholder="At least 8 characters" /></label>
          <label>Confirm password<input name="confirmPassword" type="password" autoComplete="new-password" value={form.confirmPassword} onChange={update} required minLength="8" maxLength="128" placeholder="Enter your password again" /></label>
          <button className="button button-wide" type="submit" disabled={busy}>{busy ? 'Creating account…' : 'Create account'} <span aria-hidden="true">→</span></button>
        </form>
        <p className="auth-switch">Already learning with us? <a href="#/login">Log in</a></p>
      </section>
    </main>
  );
}
