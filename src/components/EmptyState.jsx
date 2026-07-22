export default function EmptyState({ onReset }) {
  return (
    <div className="empty-state">
      <h2>No products found</h2>
      <p>Try adjusting your search or category filter.</p>
      {onReset && (
        <button className="reset-btn" onClick={onReset}>
          Clear Filters
        </button>
      )}
    </div>
  );
}
