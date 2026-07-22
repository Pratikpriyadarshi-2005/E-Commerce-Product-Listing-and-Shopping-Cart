import { formatCurrency } from '../utils/formatCurrency';

export default function CartItem({ item, onUpdateQuantity, onRemove }) {
  return (
    <div className="cart-item">
      <div className="item-details">
        <h4>{item.name}</h4>
        <span className="item-price">{formatCurrency(item.price * item.quantity)}</span>
      </div>
      <div className="item-actions">
        <div className="quantity-controls">
          <button 
            onClick={() => onUpdateQuantity(item.id, -1)} 
            disabled={item.quantity <= 1}
            aria-label={`Decrease quantity of ${item.name}`}
          >
            -
          </button>
          <span>{item.quantity}</span>
          <button 
            onClick={() => onUpdateQuantity(item.id, 1)}
            aria-label={`Increase quantity of ${item.name}`}
          >
            +
          </button>
        </div>
        <button 
          className="remove-btn" 
          onClick={() => onRemove(item.id)}
          aria-label={`Remove ${item.name} from cart`}
        >
          Remove
        </button>
      </div>
    </div>
  );
}
