import { NavLink } from 'react-router-dom';
const items = [['dashboard', 'Home'], ['progress', 'Progress'], ['achievements', 'Badges'], ['profile', 'Profile']];
export default function NavBar() { return <nav className="bottom-nav">{items.map(([to, label]) => <NavLink key={to} to={`/${to}`} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}><span>{label}</span></NavLink>)}</nav>; }
