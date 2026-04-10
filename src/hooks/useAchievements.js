import { useUserProgressContext } from '../context/UserProgressContext';
export const useAchievements = () => { const { badgeList } = useUserProgressContext(); return { badges: badgeList }; };
