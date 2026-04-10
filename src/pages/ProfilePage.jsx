import { useState } from 'react';
import PageWrapper from '../components/layout/PageWrapper';
import ThemeToggle from '../components/layout/ThemeToggle';
import { useAuth } from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';
import { useUserProgressContext } from '../context/UserProgressContext';
import { useTheme } from '../hooks/useTheme';
import { avatars } from '../data/avatars';

export default function ProfilePage() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const { selectedAvatar, selectedGoals, profileName, setProfileName, exportData, setAppTheme, setSelectedAvatar } = useUserProgressContext();
  const { theme, toggleTheme } = useTheme();
  const [draftName, setDraftName] = useState(profileName || user?.name || '');
  const [message, setMessage] = useState('');

  const saveName = () => {
    setProfileName(draftName.trim() || 'Aman');
    setMessage('Profile saved.');
  };

  const downloadExport = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'growthquest-export.json';
    anchor.click();
    URL.revokeObjectURL(url);
    setMessage('Export downloaded.');
  };

  const syncTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    toggleTheme();
    setAppTheme(nextTheme);
  };

  return (
    <PageWrapper title="Profile" subtitle="Working settings, persistence, and session control." right={<ThemeToggle />}>
      <section className="hero-card">
        <img src={selectedAvatar.image} alt={selectedAvatar.name} className="hero-avatar" />
        <div>
          <h3>{selectedAvatar.name}</h3>
          <p className="subtle">{selectedAvatar.vibe}</p>
          <p className="subtle">Goals: {selectedGoals.join(' · ') || 'None selected'}</p>
        </div>
      </section>
      <section className="card stack-md">
        <h3>Profile settings</h3>
        <input className="field" value={draftName} onChange={(e) => setDraftName(e.target.value)} placeholder="Display name" />
        <button className="primary-btn" onClick={saveName}>Save name</button>
        {message ? <p className="subtle">{message}</p> : null}
      </section>
      <section className="card stack-md">
        <h3>Account</h3>
        <div className="stack-sm">
          <div className="row-between">
            <span>Profile image</span>
            <span className="subtle">Choose avatar</span>
          </div>
          <div className="avatar-grid">
            {avatars.map((avatar) => (
              <button
                key={avatar.id}
                className={`avatar-card ${selectedAvatar.id === avatar.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedAvatar(avatar);
                  setMessage(`Profile image changed to ${avatar.name}.`);
                }}
              >
                <img src={avatar.image} alt={avatar.name} />
                <strong>{avatar.name}</strong>
                <span>{avatar.vibe}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="settings-row"><span>Theme</span><button className="ghost-btn" onClick={syncTheme}>Toggle {theme === 'dark' ? 'Light' : 'Dark'}</button></div>
        <div className="settings-row"><span>Export data</span><button className="ghost-btn" onClick={downloadExport}>JSON</button></div>
        <div className="settings-row"><span>Notifications</span><button className="ghost-btn">Manual</button></div>
        <div className="settings-row"><span>Session</span><button className="ghost-btn danger" onClick={() => { logout(); navigate('/auth'); }}>Logout</button></div>
      </section>
    </PageWrapper>
  );
}
