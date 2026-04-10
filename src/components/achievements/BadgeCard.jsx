export default function BadgeCard({ badge, onClick }) {
  return (
    <button className={`badge-card ${badge.status === 'Locked' ? 'locked' : ''}`} onClick={onClick}>
      <img src={badge.image} alt={badge.name} />
      <strong>{badge.name}</strong>
      <span>{badge.status}</span>
      <small>{badge.reward}</small>
      <p className="badge-desc">{badge.description}</p>
    </button>
  );
}
