import HabitCard from './HabitCard';
export default function HabitGrid({ habits, onToggle }) { return <div className="habit-grid">{habits.map((habit) => <HabitCard key={habit.id} habit={habit} onToggle={onToggle} />)}</div>; }
