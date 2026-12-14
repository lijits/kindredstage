function Navbar({ activeTab, setActiveTab, darkMode, setDarkMode }) {
  return (
    <header
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 1.5rem',
        borderBottom: '1px solid #d4af37',
        backgroundColor: darkMode ? '#121212' : '#ffffff',
        color: darkMode ? '#f5f5f5' : '#121212',
      }}
    >
      <div style={{ fontWeight: 'bold', fontSize: '1.25rem', color: '#d4af37' }}>
        KindredStage
      </div>

      <nav style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <button
          type="button"
          onClick={() => setActiveTab('contests')}
          style={{
            padding: '0.45rem 0.9rem',
            cursor: 'pointer',
            fontWeight: activeTab === 'contests' ? 'bold' : 'normal',
          }}
        >
          AI Contests
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('debates')}
          style={{
            padding: '0.45rem 0.9rem',
            cursor: 'pointer',
            fontWeight: activeTab === 'debates' ? 'bold' : 'normal',
          }}
        >
          Societal Debates
        </button>

        <button
          type="button"
          onClick={() => setDarkMode((prev) => !prev)}
          style={{ padding: '0.45rem 0.9rem', cursor: 'pointer' }}
        >
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </nav>
    </header>
  );
}

export default Navbar;