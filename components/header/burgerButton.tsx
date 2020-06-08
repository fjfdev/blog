interface Props {
  onClick: () => void;
}

const BurgerButton: React.FC<Props> = ({ onClick }) => {
  return (
    <a onClick={onClick} role='button' className='navbar-burger burger' aria-label='menu' aria-expanded='false' data-target='navbarBasicExample'>
      <span aria-hidden='true'></span>
      <span aria-hidden='true'></span>
      <span aria-hidden='true'></span>
    </a>
  );
};

export default BurgerButton;
