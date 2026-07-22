import ProductCard from './ProductCard';
import EmptyState from './EmptyState';
import '../styles/products.css';

export default function ProductList({ products, onAddToCart, onResetFilters }) {
  if (products.length === 0) {
    return <EmptyState onReset={onResetFilters} />;
  }
  
  return (
    <div className="products-grid">
      {products.map(product => (
        <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
      ))}
    </div>
  );
}
