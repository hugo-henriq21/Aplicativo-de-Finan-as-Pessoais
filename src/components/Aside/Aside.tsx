import { useState } from 'react';
import logo from '../../assets/logo.svg';
import {
  MdDashboard,
  MdArrowDownward,
  MdArrowUpward,
  MdExitToApp,
  MdClose,
  MdMenu,
} from 'react-icons/md';
import './Aside.css';
import { useAuth } from '../../hooks/auth';

interface AsideProps {
  className?: string; // Opcional para não dar erro se não passar
}

export default function Aside({ className = '' }: AsideProps) {
  const { signOut } = useAuth();
  const [toggleMenuIsOpened, setToggleMenuIsOpened] = useState(false);

  const handleToggleMenu = () => {
    setToggleMenuIsOpened(!toggleMenuIsOpened);
  };

  return (
    <div
      className={`main-aside ${className} ${
        toggleMenuIsOpened ? 'menu-open' : ''
      }`}
    >
      <header>
        <button
          type="button"
          className="toggleMenu-aside"
          onClick={handleToggleMenu}
        >
          {toggleMenuIsOpened ? <MdClose /> : <MdMenu />}
        </button>

        <img className="Logoimg" src={logo} alt="Logo" />
        <span>Minha Carteira</span>
      </header>

      <nav>
        <a href="/">
          <MdDashboard />
          Dashboard
        </a>
        <a href="/lista/entrance-balance">
          <MdArrowUpward />
          Entradas
        </a>
        <a href="/lista/exit-balance">
          <MdArrowDownward />
          Saídas
        </a>
        <a className="menuItemButton-aside" onClick={signOut}>
          <MdExitToApp />
          Sair
        </a>
      </nav>
    </div>
  );
}
