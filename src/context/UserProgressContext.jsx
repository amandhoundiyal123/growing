import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { avatars } from '../data/avatars';
import { calculateLevel, getNextLevelXp } from '../lib/xpEngine';
import { evaluateAchievements } from '../lib/achievementRules';
import { exportUserData, getUserProgress, toggleHabitCompletion, updateUserProfile } from '../lib/backend';
import { useAuthContext } from './AuthContext';
import { useThemeContext } from './ThemeContext';

const UserProgressContext = createContext(null);

export const defaultHabits = [
  { id: 'lift', icon: '01', title: 'Lift Session', subtitle: 'Heavy compound work', xp: 40, category: 'training' },
  { id: 'pose', icon: '02', title: 'Posing Practice', subtitle: 'Front + back control', xp: 20, category: 'discipline' },
  { id: 'food', icon: '03', title: 'Nutrition Hit', subtitle: 'Meal target complete', xp: 15, category: 'nutrition' },
  { id: 'sleep', icon: '04', title: 'Recovery Sleep', subtitle: '7.5+ hours logged', xp: 25, category: 'recovery' },
];

const emptyProgress = {
  name: 'Aman',
  avatarId: 'baki',
  goals: ['Muscle', 'Discipline'],
  onboardingCompleted: false,
  stats: {
    xp: 0,
    totalDays: 0,
    currentStreak: 0,
    bestStreak: 0,
    weeklyData: [0, 0, 0, 0, 0, 0, 0],
    monthlyData: [0, 0, 0, 0],
    categoryCounts: { training: 0, recovery: 0, nutrition: 0, discipline: 0 },
    completionsByDate: {},
  },
};

function todayKey() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function UserProgressProvider({ children }) {
  const { user, isAuthed, refreshUser } = useAuthContext();
  const { theme, setTheme } = useThemeContext();
  const [profile, setProfile] = useState(emptyProgress);

  useEffect(() => {
    if (!isAuthed || !user?.id) {
      setProfile(emptyProgress);
      return;
    }
    const nextProfile = getUserProgress(user.id) || emptyProgress;
    setProfile(nextProfile);
    if (nextProfile.theme && nextProfile.theme !== theme) {
      setTheme(nextProfile.theme);
    }
  }, [isAuthed, user?.id]);

  const selectedAvatar = avatars.find((avatar) => avatar.id === profile.avatarId) || avatars[0];
  const completedToday = new Set(profile.stats.completionsByDate?.[todayKey()]?.completedHabits || []);
  const habitState = defaultHabits.map((habit) => ({ ...habit, done: completedToday.has(habit.id) }));
  const xp = profile.stats.xp || 0;
  const level = calculateLevel(xp);
  const nextLevelXp = getNextLevelXp(level);
  const achievements = evaluateAchievements({ profile, habits: defaultHabits });

  const saveProfile = (updates) => {
    if (!user?.id) return;
    const result = updateUserProfile(user.id, updates);
    setProfile(result.progress);
    refreshUser();
    if (result.progress.theme && result.progress.theme !== theme) {
      setTheme(result.progress.theme);
    }
  };

  const value = useMemo(() => ({
    selectedAvatar,
    selectedGoals: profile.goals,
    totalDays: profile.stats.totalDays || 0,
    xp,
    level,
    nextLevelXp,
    streak: profile.stats.currentStreak || 0,
    bestStreak: profile.stats.bestStreak || 0,
    weeklyData: profile.stats.weeklyData || [0, 0, 0, 0, 0, 0, 0],
    monthlyData: profile.stats.monthlyData || [0, 0, 0, 0],
    categoryCounts: profile.stats.categoryCounts || { training: 0, recovery: 0, nutrition: 0, discipline: 0 },
    completionsByDate: profile.stats.completionsByDate || {},
    habitState,
    badgeList: achievements,
    profileName: profile.name,
    onboardingCompleted: profile.onboardingCompleted,
    setSelectedAvatar: (avatar) => saveProfile({ avatarId: avatar.id }),
    setSelectedGoals: (goals) => saveProfile({ goals }),
    setProfileName: (name) => saveProfile({ name }),
    setAppTheme: (nextTheme) => saveProfile({ theme: nextTheme }),
    toggleHabit: (id) => {
      if (!user?.id) return;
      const habit = defaultHabits.find((entry) => entry.id === id);
      if (!habit) return;
      const nextProfile = toggleHabitCompletion(user.id, habit);
      setProfile(nextProfile);
    },
    exportData: () => exportUserData(user.id),
  }), [selectedAvatar, profile, xp, level, nextLevelXp, achievements, habitState, user?.id, refreshUser, theme]);

  return <UserProgressContext.Provider value={value}>{children}</UserProgressContext.Provider>;
}

export const useUserProgressContext = () => useContext(UserProgressContext);
