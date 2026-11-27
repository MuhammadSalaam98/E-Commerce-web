export default function Header({ cartCount, onCartClick }) {
  return (
    <header className="header">
      <h1>Mini Shop</h1>
      <button className="button" onClick={onCartClick}>
        Cart ({cartCount})
      </button>
    </header>
  );
}
