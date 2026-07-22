import CartItem from './CartItem';
import { formatCurrency } from '../utils/formatCurrency';
import '../styles/cart.css';

export default function Cart({ cartItems, totalPrice, onUpdateQuantity, onRemove }) {
  if (cartItems.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Your Cart</h2>
        <p>The cart is currently empty.</p>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Your Cart</h2>
      <div className="cart-item-list">
        {cartItems.map(item => (
          <CartItem 
            key={item.id} 
            item={item} 
            onUpdateQuantity={onUpdateQuantity}
            onRemove={onRemove}
          />
        ))}
      </div>
      <div className="cart-footer">
        <div className="total-row">
          <span>Total:</span>
          <strong>{formatCurrency(totalPrice)}</strong>
        </div>
        <button className="checkout-btn">Checkout</button>
      </div>
    </div>
  );
}
