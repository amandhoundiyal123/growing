export function evaluateAchievements({ profile, habits }) {
  const stats = profile.stats;
  const completedDates = Object.values(stats.completionsByDate || {});
  const totalCompletions = completedDates.reduce((sum, entry) => sum + entry.completedHabits.length, 0);
  const allHabitsInDay = completedDates.some((entry) => entry.completedHabits.length === habits.length);

  return [
    {
      id: 'iron-initiate',
      name: 'Iron Initiate',
      reward: '+50 XP',
      image: '/badges/iron-initiate.svg',
      status: totalCompletions >= 1 ? 'Unlocked' : 'Locked',
      description: 'Complete your first tracked habit.',
    },
    {
      id: 'discipline-core',
      name: 'Discipline Core',
      reward: '+80 XP',
      image: '/badges/discipline-core.svg',
      status: stats.currentStreak >= 3 ? 'Unlocked' : 'Locked',
      description: 'Hold a 3-day streak.',
    },
    {
      id: 'night-engine',
      name: 'Night Engine',
      reward: '+120 XP',
      image: '/badges/night-engine.svg',
      status: stats.xp >= 150 ? 'Unlocked' : 'Locked',
      description: 'Cross 150 XP.',
    },
    {
      id: 'unbreakable',
      name: 'Unbreakable',
      reward: '+180 XP',
      image: '/badges/unbreakable.svg',
      status: stats.bestStreak >= 7 ? 'Unlocked' : 'Locked',
      description: 'Hold a 7-day streak.',
    },
    {
      id: 'stone-heart',
      name: 'Stone Heart',
      reward: '+240 XP',
      image: '/badges/stone-heart.svg',
      status: allHabitsInDay ? 'Unlocked' : 'Locked',
      description: 'Finish every habit in one day.',
    },
    {
      id: 'silent-king',
      name: 'Silent King',
      reward: '+300 XP',
      image: '/badges/silent-king.svg',
      status: stats.totalDays >= 14 ? 'Unlocked' : 'Locked',
      description: 'Log progress across 14 separate days.',
    },
  ];
}
