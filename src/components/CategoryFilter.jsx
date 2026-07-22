import '../styles/filter.css';

export default function CategoryFilter({ category, setCategory }) {
  const categories = ['All', 'Electronics', 'Fashion', 'Accessories', 'Sports'];
  
  return (
    <select 
      className="category-select"
      value={category} 
      onChange={(e) => setCategory(e.target.value)}
      aria-label="Filter by category"
    >
      {categories.map(cat => (
        <option key={cat} value={cat}>{cat}</option>
      ))}
    </select>
  );
}
