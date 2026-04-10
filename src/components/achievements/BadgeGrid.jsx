import BadgeCard from './BadgeCard';
export default function BadgeGrid({ badges }) {
  return <div className="badge-grid">{badges.map((badge) => <BadgeCard key={badge.id} badge={badge} onClick={() => {}} />)}</div>;
}
