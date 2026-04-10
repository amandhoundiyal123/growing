import PageWrapper from '../components/layout/PageWrapper';
import ThemeToggle from '../components/layout/ThemeToggle';
import HabitGrid from '../components/habits/HabitGrid';
import StreakBadge from '../components/streak/StreakBadge';
import XPBar from '../components/progress/XPBar';
import StatCard from '../components/progress/StatCard';
import { useHabits } from '../hooks/useHabits';
import { useStreaks } from '../hooks/useStreaks';
import { useXP } from '../hooks/useXP';
import { useUserProgressContext } from '../context/UserProgressContext';
export default function DashboardPage() {
  const { habits, toggleHabit } = useHabits(); const { streak } = useStreaks(); const { xp, level, nextLevelXp } = useXP(); const { selectedAvatar } = useUserProgressContext(); const doneCount = habits.filter((habit) => habit.done).length;
  return <PageWrapper title="Dashboard" subtitle="All progress starts blank. Earn every bar." right={<ThemeToggle />}><section className="hero-card"><img src={selectedAvatar.image} alt={selectedAvatar.name} className="hero-avatar" /><div><p className="eyebrow">Current profile</p><h3>{selectedAvatar.name}</h3><p className="subtle">{selectedAvatar.vibe}</p></div><StreakBadge streak={streak} /></section><section className="card stack-md"><XPBar value={xp} total={nextLevelXp} label={`Level ${level}`} /><div className="stats-grid"><StatCard label="Habits done" value={doneCount} /><StatCard label="XP today" value={xp} /><StatCard label="Current streak" value={streak} /></div></section><section className="stack-md"><div className="row-between"><h3>Today’s habits</h3><span className="subtle">Tap to fill the bars</span></div><HabitGrid habits={habits} onToggle={toggleHabit} /></section></PageWrapper>;
}
