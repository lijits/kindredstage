import { useState } from 'react';
import Navbar from './components/Navbar';
import ContestList from './components/ContestList';
import DebateList from './components/DebateList';
import LoginForm from './components/LoginForm';

const INITIAL_CONTESTS = [
  {
    id: 1,
    title: "Tomorrow's Mirror",
    category: 'Story',
    status: 'open',
    description: 'Write a short story (under 400 words) about two neighbors living in a smart city ten years from now.',
  },
  {
    id: 2,
    title: 'Echoes of Melody',
    category: 'Singing',
    status: 'open',
    description: 'Submit a vocal performance with clear pitch and emotion evaluated with AI feedback.',
  },
];

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [contests] = useState(INITIAL_CONTESTS);
  const [pendingContestId, setPendingContestId] = useState(null);
  const [selectedContestId, setSelectedContestId] = useState(null);

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const handleRequireLogin = (contestId) => {
    setPendingContestId(contestId);
    setShowLogin(true);
  };

  const handleLoginSuccess = (loggedInUser) => {
    setUser(loggedInUser);
    setShowLogin(false);

    if (pendingContestId) {
      setSelectedContestId(pendingContestId);
      setPendingContestId(null);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    setUser(null);
    setSelectedContestId(null);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '0 24px 40px',
        backgroundColor: darkMode ? '#0f172a' : '#f8fafc',
        color: darkMode ? '#f8fafc' : '#0f172a',
      }}
    >
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        user={user}
        onOpenLogin={() => setShowLogin(true)}
        onLogout={handleLogout}
      />

      {showLogin ? (
        <LoginForm
          onLoginSuccess={handleLoginSuccess}
          onClose={() => {
            setShowLogin(false);
            setPendingContestId(null);
          }}
        />
      ) : (
        <>
          <ContestList
            contests={contests}
            user={user}
            onRequireLogin={handleRequireLogin}
            selectedContestId={selectedContestId}
            setSelectedContestId={setSelectedContestId}
          />
          <DebateList />
        </>
      )}
    </div>
  );
}

export default App;