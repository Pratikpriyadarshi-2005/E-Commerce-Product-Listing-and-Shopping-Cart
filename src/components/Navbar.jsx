import SearchBar from './SearchBar';
import '../styles/navbar.css';

export default function Navbar({ cartItemCount, searchQuery, setSearchQuery }) {
  return (
    <header className="navbar">
      <div className="navbar-container">
        <h1 className="logo">MyStore</h1>
        
        <div className="search-container">
          <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        </div>

        <div className="cart-indicator">
          <span>Cart ({cartItemCount})</span>
        </div>
      </div>
    </header>
  );
}
