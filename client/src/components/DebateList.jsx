import { useEffect, useState } from 'react';

function DebateList({ darkMode = true }) {
  const [debates, setDebates] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchDebates() {
      setLoading(true);
      setError('');

      try {
        const res = await fetch('http://localhost:5000/api/debates');
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data = await res.json();
        setDebates(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || 'Unable to load debates');
      } finally {
        setLoading(false);
      }
    }

    fetchDebates();
  }, []);

  const cardStyle = {
    border: '1px solid #d4af37',
    borderRadius: '8px',
    padding: '1rem',
    marginBottom: '0.9rem',
    backgroundColor: darkMode ? '#1b1b1b' : '#fafafa',
    color: darkMode ? '#f5f5f5' : '#121212',
  };

  return (
    <section style={{ padding: '1.5rem' }}>
      <h2 style={{ marginTop: 0, marginBottom: '1rem', color: '#d4af37' }}>
        Societal Debates
      </h2>

      {loading && <p>Loading debates...</p>}

      {!loading && error && (
        <p style={{ color: '#e55353' }}>Could not load debates: {error}</p>
      )}

      {!loading && !error && debates.length === 0 && (
        <p>No debate topics available yet.</p>
      )}

      {!loading &&
        !error &&
        debates.map((debate) => (
          <article key={debate.id} style={cardStyle}>
            <h3 style={{ margin: '0 0 0.4rem 0' }}>{debate.topic}</h3>
            <p style={{ margin: '0 0 0.75rem 0' }}>{debate.description}</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <strong>Side A:</strong> {debate.position_a}
              </div>
              <div>
                <strong>Side B:</strong> {debate.position_b}
              </div>
            </div>
          </article>
        ))}
    </section>
  );
}

export default DebateList;