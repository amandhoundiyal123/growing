import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/layout/PageWrapper';
import ThemeToggle from '../components/layout/ThemeToggle';
import { avatars } from '../data/avatars';
import { useAuth } from '../hooks/useAuth';
import { useUserProgressContext } from '../context/UserProgressContext';

const goals = ['Muscle', 'Consistency', 'Discipline', 'Recovery', 'Focus', 'Conditioning'];

export default function OnboardingPage() {
  const navigate = useNavigate();
  const { completeOnboarding, user } = useAuth();
  const { selectedGoals, setSelectedGoals, selectedAvatar, setSelectedAvatar, profileName, setProfileName } = useUserProgressContext();

  const toggleGoal = (goal) => {
    const nextGoals = selectedGoals.includes(goal)
      ? selectedGoals.filter((item) => item !== goal)
      : [...selectedGoals, goal];
    setSelectedGoals(nextGoals);
  };

  const startTracking = async () => {
    await completeOnboarding({
      name: profileName,
      goals: selectedGoals,
      avatarId: selectedAvatar.id,
    });
    navigate('/dashboard');
  };

  return (
    <PageWrapper title="Onboarding" subtitle="Set identity, targets, and defaults." right={<ThemeToggle />}>
      <section className="card stack-lg">
        <h3>Profile name</h3>
        <input className="field" value={profileName || user?.name || ''} onChange={(e) => setProfileName(e.target.value)} placeholder="Your display name" />
      </section>
      <section className="card stack-lg">
        <h3>Goal picker</h3>
        <div className="pill-grid">
          {goals.map((goal) => (
            <button key={goal} className={`pill ${selectedGoals.includes(goal) ? 'active' : ''}`} onClick={() => toggleGoal(goal)}>
              {goal}
            </button>
          ))}
        </div>
      </section>
      <section className="card stack-lg">
        <h3>Avatar selection</h3>
        <div className="avatar-grid">
          {avatars.map((avatar) => (
            <button key={avatar.id} className={`avatar-card ${selectedAvatar.id === avatar.id ? 'active' : ''}`} onClick={() => setSelectedAvatar(avatar)}>
              <img src={avatar.image} alt={avatar.name} />
              <strong>{avatar.name}</strong>
              <span>{avatar.vibe}</span>
            </button>
          ))}
        </div>
      </section>
      <button className="primary-btn" onClick={startTracking}>Start tracking</button>
    </PageWrapper>
  );
}
