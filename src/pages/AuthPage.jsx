import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function AuthPage() {
  const navigate = useNavigate();
  const { login, signup, authError, clearAuthError } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [pending, setPending] = useState(false);
  const [localError, setLocalError] = useState('');

  const submit = async (event) => {
    event.preventDefault();
    clearAuthError();
    setLocalError('');

    if (!form.email.trim() || !form.password.trim()) {
      setLocalError('Email and password are required.');
      return;
    }

    if (mode === 'signup' && !form.name.trim()) {
      setLocalError('Name is required for sign up.');
      return;
    }

    try {
      setPending(true);
      if (mode === 'signup') {
        await signup(form);
        navigate('/onboarding');
      } else {
        const user = await login(form);
        navigate(user?.profile?.onboardingCompleted ? '/dashboard' : '/onboarding');
      }
    } catch {
      // handled by context
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-art">
        <div className="hero-plate">
          <p>GrowthQuest</p>
          <h1>Built for discipline, not toy UI.</h1>
          <span>Working auth. Persistent progress. Black and white only.</span>
        </div>
      </div>
      <form className="auth-panel" onSubmit={submit}>
        <div className="row-between">
          <h2>{mode === 'login' ? 'Login' : 'Create account'}</h2>
          <button type="button" className="ghost-btn" onClick={() => { clearAuthError(); setLocalError(''); setMode((p) => (p === 'login' ? 'signup' : 'login')); }}>
            {mode === 'login' ? 'Need account?' : 'Have account?'}
          </button>
        </div>
        {mode === 'signup' ? (
          <input className="field" placeholder="Name" value={form.name} onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))} />
        ) : null}
        <input className="field" placeholder="Email" type="email" value={form.email} onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))} />
        <input className="field" placeholder="Password" type="password" value={form.password} onChange={(e) => setForm((prev) => ({ ...prev, password: e.target.value }))} />
        {(localError || authError) ? <p className="error-text">{localError || authError}</p> : null}
        <button className="primary-btn" type="submit" disabled={pending}>{pending ? 'Please wait...' : mode === 'login' ? 'Login' : 'Create account'}</button>
        <p className="subtle">Data is stored locally in your browser for now, so the app works end to end without extra setup.</p>
      </form>
    </div>
  );
}
