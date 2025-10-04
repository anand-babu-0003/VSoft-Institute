"use client";

export default function BasicTestPage() {
  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '28rem',
        backgroundColor: 'white',
        borderRadius: '1rem',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        padding: '2rem'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{
            width: '4rem',
            height: '4rem',
            backgroundColor: '#1e40af',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1rem'
          }}>
            <span style={{ color: 'white', fontSize: '1.5rem' }}>🔐</span>
          </div>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: 'bold',
            color: '#1e3a8a',
            marginBottom: '0.5rem'
          }}>
            Basic Test Page
          </h1>
          <p style={{ color: '#64748b' }}>
            This page uses only inline styles - no external dependencies
          </p>
        </div>
        
        <div style={{
          backgroundColor: '#f8fafc',
          border: '1px solid #e2e8f0',
          borderRadius: '0.5rem',
          padding: '1rem',
          marginBottom: '1rem'
        }}>
          <h3 style={{
            fontWeight: '600',
            color: '#1e3a8a',
            marginBottom: '0.5rem'
          }}>
            Debug Information
          </h3>
          <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
            <p><strong>Status:</strong> Page is loading correctly</p>
            <p><strong>Time:</strong> {new Date().toLocaleString()}</p>
            <p><strong>URL:</strong> Client-side rendering</p>
          </div>
        </div>
        
        <button 
          onClick={() => alert('Button clicked! Basic functionality works.')}
          style={{
            width: '100%',
            backgroundColor: '#1e40af',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            padding: '0.75rem',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer'
          }}
        >
          Test Button
        </button>
      </div>
    </div>
  );
}
