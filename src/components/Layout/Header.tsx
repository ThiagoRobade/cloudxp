import { FiMenu, FiUser } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { FocusModeToggle } from '../FocusModeToggle/FocusModeToggle';
import { Logo } from '../Logo/Logo';
import { ThemeToggle } from '../ThemeToggle/ThemeToggle';

interface HeaderProps {
  onToggleSidebar: () => void;
  isSidebarOpen: boolean;
}

export function Header({ onToggleSidebar, isSidebarOpen }: HeaderProps) {
  return (
    <header className="layout-header">
      <div className="layout-header__left">
        <button
          type="button"
          className="layout-header__menu-btn"
          onClick={onToggleSidebar}
          aria-label={isSidebarOpen ? 'Recolher menu lateral' : 'Expandir menu lateral'}
          aria-expanded={isSidebarOpen}
        >
          <FiMenu size={22} aria-hidden="true" />
        </button>

        <Link to="/" className="layout-header__brand" aria-label="CloudXP — Página inicial">
          <Logo />
        </Link>
      </div>

      <div className="layout-header__right">
        <FocusModeToggle />
        <ThemeToggle />
        <Link
          to="/perfil"
          className="layout-header__profile-btn"
          aria-label="Meu Perfil e Progresso"
          title="Meu Perfil e Progresso"
        >
          <FiUser size={20} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
}
