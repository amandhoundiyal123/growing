import PageWrapper from '../components/layout/PageWrapper';
import ThemeToggle from '../components/layout/ThemeToggle';
import BadgeGrid from '../components/achievements/BadgeGrid';
import { useAchievements } from '../hooks/useAchievements';

export default function AchievementsPage() {
  const { badges } = useAchievements();
  const unlocked = badges.filter((badge) => badge.status === 'Unlocked').length;

  return (
    <PageWrapper title="Badges" subtitle="Masculine monochrome unlocks based on actual progress." right={<ThemeToggle />}>
      <section className="hero-card">
        <div>
          <p className="eyebrow">Badge status</p>
          <h3>{unlocked} / {badges.length} unlocked</h3>
          <p className="subtle">Locked badges open automatically as you train, log, and hold streaks.</p>
        </div>
      </section>
      <BadgeGrid badges={badges} />
    </PageWrapper>
  );
}
