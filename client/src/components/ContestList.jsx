import { useEffect, useState } from 'react';

function ContestList({ darkMode = true }) {
  const [contests, setContests] = useState([]);
  const [category, setCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchContests() {
      setLoading(true);
      setError('');

      try {
        const res = await fetch('http://localhost:5000/api/contests');
        if (!res.ok) {
          throw new Error(`Request failed with status ${res.status}`);
        }
        const data = await res.json();
        setContests(Array.isArray(data) ? data : []);
      } catch (err) {
        setError(err.message || 'Unable to load contests');
      } finally {
        setLoading(false);
      }
    }

    fetchContests();
  }, []);

  const filteredContests =
    category === 'all'
      ? contests
      : contests.filter((item) => item.category === category);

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
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '0.75rem',
          marginBottom: '1rem',
        }}
      >
        <h2 style={{ margin: 0, color: '#d4af37' }}>AI Contests</h2>

        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {['all', 'singing', 'story'].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              style={{
                padding: '0.35rem 0.75rem',
                cursor: 'pointer',
                textTransform: 'capitalize',
                fontWeight: category === cat ? 'bold' : 'normal',
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading && <p>Loading contests...</p>}

      {!loading && error && (
        <p style={{ color: '#e55353' }}>Could not load contests: {error}</p>
      )}

      {!loading && !error && filteredContests.length === 0 && (
        <p>No contests found for this filter yet.</p>
      )}

      {!loading &&
        !error &&
        filteredContests.map((contest) => (
          <article key={contest.id} style={cardStyle}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <h3 style={{ margin: '0 0 0.4rem 0' }}>{contest.title}</h3>
              <span>
                {contest.category} • {contest.status}
              </span>
            </div>
            <p style={{ margin: 0 }}>{contest.ai_prompt}</p>
          </article>
        ))}
    </section>
  );
}

export default ContestList;
