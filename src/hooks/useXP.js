import { useUserProgressContext } from '../context/UserProgressContext';
export const useXP = () => { const { xp, level, nextLevelXp, weeklyData, monthlyData } = useUserProgressContext(); return { xp, level, nextLevelXp, weeklyData, monthlyData }; };
