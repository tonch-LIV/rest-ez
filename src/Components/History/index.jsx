import './History.scss';

/**
 * Lists saved API calls and allows selection of their cached results.
 * @param {object} props - Component properties.
 * @param {Array<object>} props.history - Saved API attempts.
 * @param {number|null} props.selectedId - Currently selected entry.
 * @param {boolean} props.loading - Whether a request is running.
 * @param {Function} props.onSelect - Receives the selected entry ID.
 * @returns {import('react').ReactElement} Request history.
 */
function History({ history, selectedId, loading, onSelect }) {
  return (
    <section className="history panel" aria-label="Request history">
      <h2>Request history</h2>

      {history.length === 0 ? (
        <p>No requests yet.</p>
      ) : (
        <ol>
          {history.map((entry) => (
            <li key={entry.id}>
              <button
                type="button"
                disabled={loading}
                aria-pressed={selectedId === entry.id}
                onClick={() => onSelect(entry.id)}
              >
                <strong>{entry.request.method}</strong>{' '}
                <span className="history-url">{entry.request.url}</span>{' '}
                <span className="history-status">
                  {entry.data
                    ? `HTTP ${entry.data.status}`
                    : 'Failed'}
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export default History;