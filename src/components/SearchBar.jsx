import '../styles/search.css';

export default function SearchBar({ searchQuery, setSearchQuery }) {
  return (
    <input 
      type="text" 
      className="search-input"
      placeholder="Search for products..." 
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      aria-label="Search products"
    />
  );
}
