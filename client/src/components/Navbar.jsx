function Navbar({ darkMode, setDarkMode, user, onOpenLogin, onLogout }) {
  return (
    <nav
      style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '1rem 2rem',
        borderBottom: '1px solid #eab308',
      }}
    >
      <h1 style={{ color: '#eab308', margin: 0 }}>KindredStage</h1>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <button type="button">AI Contests</button>
        <button type="button">Societal Debates</button>
        <button type="button" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>

        {user ? (
          <button type="button" onClick={onLogout}>
            Logout ({user.name || user.email})
          </button>
        ) : (
          <button type="button" onClick={onOpenLogin}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;