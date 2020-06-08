import Link from 'next/link';
import { useState } from 'react';

import BurgerButton from './burgerButton';

interface State {
  showNavBarClass: string;
}

const initialState = {
  showNavBarClass: '',
};

const Header = () => {
  const [state, setState] = useState<State>(initialState);

  const onBurgerClick = () => {
    const nextClass = state.showNavBarClass === '' ? 'is-active' : '';
    setState({ ...state, showNavBarClass: nextClass });
  };

  return (
    <nav className='navbar is-transparent is-spaced' role='navigation' aria-label='main navigation'>
      <div className='navbar-brand'>
        <Link href='/'>
          <img className='navbar-item' src='/images/fjfdev.png' width='150' />
        </Link>

        <BurgerButton onClick={onBurgerClick}></BurgerButton>
      </div>

      <div id='navbarBasicExample' className={`navbar-menu ${state.showNavBarClass}`}>
        <div className='navbar-end'>
          <Link href='/'>
            <a className='navbar-item has-text-weight-bold'>Home</a>
          </Link>
          <Link href='about'>
            <a className='navbar-item has-text-weight-bold'>About</a>
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;
