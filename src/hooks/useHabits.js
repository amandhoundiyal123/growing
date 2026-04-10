import { useUserProgressContext } from '../context/UserProgressContext';
export const useHabits = () => { const { habitState, toggleHabit } = useUserProgressContext(); return { habits: habitState, toggleHabit }; };
