import { AuthProvider, useAuth } from './AuthContext';
import Login from './pages/Login';
import CustomerForm from './components/CustomerForm';
import { LogOut, LayoutDashboard } from 'lucide-react';

function ProtectedApp() {
  const { user, signOut } = useAuth();

  if (!user) {
    return <Login />;
  }

  return (
    <>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '4rem',
        padding: '1rem 0',
        borderBottom: '1px solid var(--glass-border)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{
            background: 'linear-gradient(135deg, var(--color-accent), #ec4899)',
            padding: '0.5rem',
            borderRadius: '12px',
            display: 'flex'
          }}>
            <LayoutDashboard size={24} color="white" />
          </div>
          <span style={{ fontSize: '1.2rem', fontWeight: 600, letterSpacing: '-0.02em' }}>CustomerHub</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>{user.email}</span>
          <button onClick={signOut} style={{ padding: '0.5rem 0.8rem', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <LogOut size={16} />
            Sign Out
          </button>
        </div>
      </header>

      <main>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <h1>Customer Management</h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto' }}>
            Add and manage your customer details in a secure, streamlined environment.
          </p>
        </div>

        <CustomerForm />
      </main>
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <ProtectedApp />
    </AuthProvider>
  );
}

export default App;
