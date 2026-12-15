import { useState } from 'react';

function ContestList({ contests = [], user, onRequireLogin, selectedContestId, setSelectedContestId }) {
  const [filter, setFilter] = useState('All');
  const [submissionText, setSubmissionText] = useState('');

  const filteredContests =
    filter === 'All'
      ? contests
      : contests.filter((c) => c.category?.toLowerCase() === filter.toLowerCase());

  const handleEnterClick = (contest) => {
    if (!user) {
      // Save the contest ID so it opens automatically right after login
      onRequireLogin(contest.id);
      return;
    }
    setSelectedContestId(selectedContestId === contest.id ? null : contest.id);
  };

  const handleEntrySubmit = (e, contestId) => {
    e.preventDefault();
    alert(`Entry submitted by ${user.name || user.email} for contest #${contestId}!`);
    setSubmissionText('');
    setSelectedContestId(null);
  };

  return (
    <section style={{ padding: '20px 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h2 style={{ color: '#eab308' }}>AI Contests</h2>
        <div>
          {['All', 'Singing', 'Story'].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                marginLeft: '8px',
                padding: '6px 14px',
                backgroundColor: filter === tab ? '#4b5563' : '#374151',
                color: '#fff',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {filteredContests.map((contest) => (
        <div
          key={contest.id}
          style={{
            border: '1px solid #eab308',
            borderRadius: '8px',
            padding: '18px',
            marginTop: '14px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <h3 style={{ margin: 0 }}>{contest.title}</h3>
            <span>{contest.category} • {contest.status || 'open'}</span>
          </div>

          <p>{contest.description}</p>

          <button
            onClick={() => handleEnterClick(contest)}
            style={{
              padding: '8px 16px',
              backgroundColor: '#eab308',
              color: '#000',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer',
            }}
          >
            {user ? 'Enter Contest' : 'Login to Enter Contest'}
          </button>

          {/* Show entry form ONLY when user is logged in AND clicked this contest */}
          {user && selectedContestId === contest.id && (
            <form onSubmit={(e) => handleEntrySubmit(e, contest.id)} style={{ marginTop: '14px' }}>
              <textarea
                rows="4"
                placeholder="Write your story or paste your singing audio link here..."
                value={submissionText}
                onChange={(e) => setSubmissionText(e.target.value)}
                required
                style={{ width: '100%', padding: '10px', borderRadius: '6px' }}
              />
              <button
                type="submit"
                style={{
                  marginTop: '8px',
                  padding: '8px 16px',
                  backgroundColor: '#2563eb',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer',
                }}
              >
                Submit Entry
              </button>
            </form>
          )}
        </div>
      ))}
    </section>
  );
}

export default ContestList;