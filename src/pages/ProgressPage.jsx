import PageWrapper from '../components/layout/PageWrapper';
import ThemeToggle from '../components/layout/ThemeToggle';
import WeeklyChart from '../components/progress/WeeklyChart';
import StatCard from '../components/progress/StatCard';
import StreakCalendar from '../components/streak/StreakCalendar';
import { useXP } from '../hooks/useXP';
import { useStreaks } from '../hooks/useStreaks';
import { useUserProgressContext } from '../context/UserProgressContext';

export default function ProgressPage() {
  const { weeklyData, monthlyData, xp, level } = useXP();
  const { totalDays, streak, bestStreak } = useStreaks();
  const { categoryCounts } = useUserProgressContext();
  const weekly = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((label, index) => ({ label, value: weeklyData[index] ?? 0 }));
  const monthly = ['W1', 'W2', 'W3', 'W4'].map((label, index) => ({ label, value: monthlyData[index] ?? 0 }));
  const breakdown = [
    { label: 'Training', value: categoryCounts.training || 0 },
    { label: 'Recovery', value: categoryCounts.recovery || 0 },
    { label: 'Nutrition', value: categoryCounts.nutrition || 0 },
    { label: 'Discipline', value: categoryCounts.discipline || 0 },
  ];

  return (
    <PageWrapper title="Progress" subtitle="No fake fill. Every metric is earned and stored." right={<ThemeToggle />}>
      <section className="stats-grid dense">
        <StatCard label="Total days" value={totalDays} />
        <StatCard label="Current streak" value={streak} />
        <StatCard label="Best streak" value={bestStreak} />
        <StatCard label="Level" value={level} />
        <StatCard label="Total XP" value={xp} />
      </section>
      <section className="card stack-md">
        <div className="row-between"><h3>Weekly bar graph</h3><span className="subtle">7-day output</span></div>
        <WeeklyChart data={weekly} />
      </section>
      <section className="card stack-md">
        <div className="row-between"><h3>Monthly bar graph</h3><span className="subtle">4-week rollup</span></div>
        <WeeklyChart data={monthly} />
      </section>
      <section className="card stack-md">
        <div className="row-between"><h3>Category breakdown</h3><span className="subtle">By habit type</span></div>
        <WeeklyChart data={breakdown} />
      </section>
      <section className="card stack-md">
        <div className="row-between"><h3>Heatmap</h3><span className="subtle">Discipline history</span></div>
        <StreakCalendar />
      </section>
    </PageWrapper>
  );
}
