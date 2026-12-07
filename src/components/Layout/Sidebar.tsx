import {
  FiAward,
  FiBookOpen,
  FiCheckSquare,
  FiChevronLeft,
  FiChevronRight,
  FiHome,
  FiInfo,
} from 'react-icons/fi';
import { NavLink } from 'react-router-dom';

interface SidebarProps {
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
}

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: FiHome, end: true },
  { to: '/modulos', label: 'Módulos', icon: FiBookOpen, end: false },
  { to: '/simulados', label: 'Simulados', icon: FiCheckSquare, end: false },
  { to: '/certificados', label: 'Certificados', icon: FiAward, end: false },
  { to: '/sobre', label: 'Sobre', icon: FiInfo, end: false },
];

export function Sidebar({
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
}: SidebarProps) {
  return (
    <>
      {isMobileOpen && (
        <div
          className="layout-sidebar__backdrop"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        className={[
          'layout-sidebar',
          isCollapsed ? 'layout-sidebar--collapsed' : '',
          isMobileOpen ? 'layout-sidebar--mobile-open' : '',
        ]
          .filter(Boolean)
          .join(' ')}
        aria-label="Navegação principal"
      >
        <nav className="layout-sidebar__nav">
          {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              onClick={onCloseMobile}
              title={isCollapsed ? label : undefined}
              className={({ isActive }) =>
                ['layout-sidebar__link', isActive ? 'layout-sidebar__link--active' : '']
                  .filter(Boolean)
                  .join(' ')
              }
            >
              <Icon size={20} className="layout-sidebar__icon" aria-hidden="true" />
              <span className="layout-sidebar__label">{label}</span>
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="layout-sidebar__collapse-btn"
          onClick={onToggleCollapse}
          aria-label={isCollapsed ? 'Expandir barra lateral' : 'Recolher barra lateral'}
        >
          {isCollapsed ? (
            <FiChevronRight size={20} aria-hidden="true" />
          ) : (
            <>
              <FiChevronLeft size={20} aria-hidden="true" />
              <span>Recolher menu</span>
            </>
          )}
        </button>
      </aside>
    </>
  );
}
