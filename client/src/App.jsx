import { useState } from 'react';
import DebateList from './components/DebateList';
import Navbar from './components/Navbar';
import ContestList from './components/ContestList';

function App() {
  const [activeTab, setActiveTab] = useState('contests');
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: darkMode ? '#0d0d0d' : '#ffffff',
        color: darkMode ? '#f5f5f5' : '#121212',
      }}
    >
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {activeTab === 'contests' && <ContestList darkMode={darkMode} />}

      {activeTab === 'debates' && <DebateList darkMode={darkMode} />}
    </div>
  );
}

export default App;