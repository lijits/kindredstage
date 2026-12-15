import { useState } from 'react';

function LoginForm({ onLoginSuccess, onClose }) {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const endpoint = isRegister
      ? 'http://localhost:5000/api/auth/register'
      : 'http://localhost:5000/api/auth/login';

    const payload = isRegister ? { name, email, password } : { email, password };

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      // Save user (and token if your backend returns one)
      const userData = data.user || { name: name || email.split('@')[0], email };
      localStorage.setItem('user', JSON.stringify(userData));
      if (data.token) localStorage.setItem('token', data.token);

      onLoginSuccess(userData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.card}>
      <div style={styles.headerRow}>
        <h2 style={styles.title}>
          {isRegister ? 'Register for KindredStage' : 'Login to KindredStage'}
        </h2>
        {onClose && (
          <button type="button" onClick={onClose} style={styles.closeBtn}>
            ✕
          </button>
        )}
      </div>

      {error && <p style={styles.error}>{error}</p>}

      <form onSubmit={handleSubmit}>
        {isRegister && (
          <div style={styles.field}>
            <label style={styles.label}>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={styles.input}
            />
          </div>
        )}

        <div style={styles.field}>
          <label style={styles.label}>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />
        </div>

        <button type="submit" disabled={loading} style={styles.submitBtn}>
          {loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
        </button>
      </form>

      <p style={styles.switchText}>
        {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
        <button
          type="button"
          onClick={() => {
            setIsRegister(!isRegister);
            setError('');
          }}
          style={styles.switchBtn}
        >
          {isRegister ? 'Login here' : 'Register here'}
        </button>
      </p>
    </div>
  );
}

const styles = {
  card: {
    maxWidth: '420px',
    margin: '40px auto',
    padding: '28px',
    backgroundColor: '#1e293b',
    borderRadius: '10px',
    border: '1px solid #eab308',
    color: '#fff',
  },
  headerRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '18px',
  },
  title: { margin: 0, fontSize: '1.35rem', color: '#facc15' },
  closeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#94a3b8',
    fontSize: '1.1rem',
    cursor: 'pointer',
  },
  field: { marginBottom: '14px', textAlign: 'left' },
  label: { display: 'block', marginBottom: '6px', fontSize: '0.95rem' },
  input: {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '6px',
    border: '1px solid #475569',
    backgroundColor: '#0f172a',
    color: '#fff',
    boxSizing: 'border-box',
  },
  submitBtn: {
    width: '100%',
    padding: '11px',
    marginTop: '6px',
    borderRadius: '6px',
    border: 'none',
    backgroundColor: '#2563eb',
    color: '#fff',
    fontWeight: '600',
    cursor: 'pointer',
  },
  error: {
    backgroundColor: '#7f1d1d',
    color: '#fecaca',
    padding: '8px 12px',
    borderRadius: '6px',
    fontSize: '0.88rem',
  },
  switchText: { marginTop: '16px', textAlign: 'center', fontSize: '0.9rem' },
  switchBtn: {
    background: 'none',
    border: 'none',
    color: '#facc15',
    textDecoration: 'underline',
    cursor: 'pointer',
    fontWeight: '600',
  },
};

export default LoginForm;