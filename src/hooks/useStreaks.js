import { useUserProgressContext } from '../context/UserProgressContext';
export const useStreaks = () => {
  const { streak, totalDays, bestStreak } = useUserProgressContext();
  return { streak, totalDays, bestStreak };
};
