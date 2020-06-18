import Link from 'next/link';
import { useState } from 'react';

import styles from './Header.module.scss';

import BurgerButton from './BurgerButton';

interface State {
  showNavBarClass: string;
}

const initialState = {
  showNavBarClass: '',
};

export const Header = () => {
  const [state, setState] = useState<State>(initialState);

  const onBurgerClick = () => {
    const nextClass = state.showNavBarClass === '' ? 'is-active' : '';
    setState({ ...state, showNavBarClass: nextClass });
  };

  return (
    <nav className={`navbar is-transparent is-spaced ${styles.navbar}`} role='navigation' aria-label='main navigation'>
      <div className='navbar-brand'>
        <Link href='/'>
          <a>
            <img className='navbar-item' alt='fjfdev-logo' src='/images/fjfdev.png' width='160' />
          </a>
          {/* <a>LOGO</a> */}
        </Link>

        <BurgerButton onClick={onBurgerClick} activeClassName={state.showNavBarClass}></BurgerButton>
      </div>

      <div id='navbar-items' className={`navbar-menu ${state.showNavBarClass}`}>
        <div className='navbar-end'>
          <Link href='/'>
            <a className='navbar-item has-text-weight-bold'>Home</a>
          </Link>
          <Link href='/about'>
            <a className='navbar-item has-text-weight-bold'>About</a>
          </Link>
        </div>
      </div>
    </nav>
  );
};
