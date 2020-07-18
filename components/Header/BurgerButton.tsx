interface Props {
  onClick: () => void;
  activeClassName: string;
}

const BurgerButton: React.FC<Props> = ({ onClick, activeClassName }) => {
  return (
    <a
      onClick={onClick}
      role='button'
      className={`navbar-burger burger ${activeClassName}`}
      aria-label='menu'
      aria-expanded='false'
      data-target='navbar-items'
    >
      <span aria-hidden='true'></span>
      <span aria-hidden='true'></span>
      <span aria-hidden='true'></span>
    </a>
  );
};

export default BurgerButton;
