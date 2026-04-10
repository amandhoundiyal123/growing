import { useUserProgressContext } from '../../context/UserProgressContext';

function getRecentDateKeys(days = 35) {
  return Array.from({ length: days }).map((_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - index));
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  });
}

export default function StreakCalendar() {
  const { completionsByDate } = useUserProgressContext();
  const cells = getRecentDateKeys();

  return (
    <div className="calendar-grid">
      {cells.map((dateKey) => {
        const count = completionsByDate?.[dateKey]?.completedHabits?.length || 0;
        const level = Math.min(4, count);
        return <div key={dateKey} className={`calendar-cell level-${level}`} title={`${dateKey}: ${count} completions`} />;
      })}
    </div>
  );
}
