import React, { useState } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/axios';
import { Loader2 } from 'lucide-react';

export const AuthView = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { token, login } = useAuth();
  const navigate = useNavigate();

  if (token) {
    return <Navigate to="/app" replace />;
  }

  const handleDemoLogin = () => {
    setEmail('demo@spendpilot.ng');
    setPassword('password123');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(false);
    setError('');

    if (isRegister && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      const endpoint = isRegister ? '/auth/register' : '/auth/login';
      const payload = isRegister
        ? { fullName, email, password, organizationName: fullName }
        : { email, password };

      const res = await api.post(endpoint, payload);
      const resPayload = res.data?.data || res.data;
      login(resPayload);
      navigate('/app', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.response?.data?.error || 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      {!isRegister ? (
        /* 1. LOGIN CARD UI */
        <div
          style={{
            width: '100%',
            maxWidth: '440px',
            margin: 'auto',
            background: '#FFFFFF',
            borderRadius: '16px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Top Back Link */}
          <div
            style={{
              padding: '0.75rem 1.25rem',
              backgroundColor: '#031E10',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Link
              to="/"
              style={{
                fontSize: '0.825rem',
                color: 'rgba(255, 255, 255, 0.8)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              &larr; Back to Home
            </Link>
            <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 700 }}>SpendPilot</span>
          </div>

          {/* Card Header Banner */}
          <div
            style={{
              backgroundColor: '#0F5132',
              color: '#FFFFFF',
              padding: '2rem 1.75rem',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #10B981, #052C17)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.85rem',
                color: '#FFFFFF',
                boxShadow: '0 4px 16px rgba(16, 185, 129, 0.4)',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </div>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.65rem', color: '#FFFFFF', margin: 0 }}>
              Welcome Back
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.8)', marginTop: '0.2rem', marginBottom: 0 }}>
              Log in to manage your business expenses & reports
            </p>
          </div>

          {/* Card Body & Form */}
          <div style={{ padding: '1.75rem 1.75rem 2rem' }}>
            {error && (
              <div
                style={{
                  backgroundColor: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  fontSize: '0.825rem',
                  padding: '0.65rem',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0F172A' }}>Email Address</label>
                <input
                  type="email"
                  placeholder="name@business.ng"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    fontSize: '0.925rem',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    outline: 'none',
                    color: '#0F172A',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.5rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0F172A' }}>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    fontSize: '0.925rem',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    outline: 'none',
                    color: '#0F172A',
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '0.85rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  backgroundColor: '#0F5132',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  marginBottom: '1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Sign In
              </button>

              <button
                type="button"
                onClick={handleDemoLogin}
                style={{
                  width: '100%',
                  padding: '0.5rem',
                  fontSize: '0.825rem',
                  fontWeight: 600,
                  backgroundColor: '#F1F5F9',
                  color: '#64748B',
                  border: '1px solid #CBD5E1',
                  borderRadius: '10px',
                  cursor: 'pointer',
                }}
              >
                Fill Demo Credentials
              </button>
            </form>

            <div
              style={{
                borderTop: '1px solid #E2E8F0',
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                textAlign: 'center',
                fontSize: '0.9rem',
                color: '#64748B',
              }}
            >
              Don't have an SME account yet?{' '}
              <button
                onClick={() => setIsRegister(true)}
                style={{
                  color: '#0F5132',
                  fontWeight: 700,
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  fontSize: 'inherit',
                }}
              >
                Register Here
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* 2. SIGN UP CARD UI */
        <div
          style={{
            width: '100%',
            maxWidth: '480px',
            margin: 'auto',
            background: '#FFFFFF',
            borderRadius: '16px',
            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Top Back Link */}
          <div
            style={{
              padding: '0.75rem 1.25rem',
              backgroundColor: '#031E10',
              display: 'flex',
              alignItems: 'center',
              justify: 'space-between',
              justifyContent: 'space-between',
            }}
          >
            <Link
              to="/"
              style={{
                fontSize: '0.825rem',
                color: 'rgba(255, 255, 255, 0.8)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              &larr; Back to Home
            </Link>
            <span style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 700 }}>SpendPilot</span>
          </div>

          {/* Card Header Banner */}
          <div
            style={{
              backgroundColor: '#0F5132',
              color: '#FFFFFF',
              padding: '2rem 1.75rem',
              textAlign: 'center',
            }}
          >
            <div
              style={{
                width: '52px',
                height: '52px',
                borderRadius: '14px',
                background: 'linear-gradient(135deg, #10B981, #052C17)',
                display: 'flex',
                alignItems: 'center',
                justify: 'center',
                justifyContent: 'center',
                margin: '0 auto 0.85rem',
                color: '#FFFFFF',
                boxShadow: '0 4px 16px rgba(16, 185, 129, 0.4)',
              }}
            >
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="5" width="20" height="14" rx="2" />
                <line x1="2" y1="10" x2="22" y2="10" />
              </svg>
            </div>
            <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: '1.65rem', color: '#FFFFFF', margin: 0 }}>
              Register SME Account
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255, 255, 255, 0.8)', marginTop: '0.2rem', marginBottom: 0 }}>
              Setup your business expense tracker in seconds
            </p>
          </div>

          {/* Card Body & Form */}
          <div style={{ padding: '1.75rem 1.75rem 2rem' }}>
            {error && (
              <div
                style={{
                  backgroundColor: '#FEF2F2',
                  border: '1px solid #FCA5A5',
                  color: '#991B1B',
                  fontSize: '0.825rem',
                  padding: '0.65rem',
                  borderRadius: '8px',
                  marginBottom: '1rem',
                }}
              >
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0F172A' }}>Business / Full Name</label>
                <input
                  type="text"
                  placeholder="e.g. Dangote Logistics Ltd or John Enterprise"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    fontSize: '0.925rem',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    outline: 'none',
                    color: '#0F172A',
                  }}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0F172A' }}>Email Address</label>
                <input
                  type="email"
                  placeholder="owner@business.ng"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  style={{
                    width: '100%',
                    padding: '0.65rem 0.9rem',
                    fontSize: '0.925rem',
                    border: '1px solid #E2E8F0',
                    borderRadius: '10px',
                    outline: 'none',
                    color: '#0F172A',
                  }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.25rem' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0F172A' }}>Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.9rem',
                      fontSize: '0.925rem',
                      border: '1px solid #E2E8F0',
                      borderRadius: '10px',
                      outline: 'none',
                      color: '#0F172A',
                    }}
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                  <label style={{ fontSize: '0.875rem', fontWeight: 600, color: '#0F172A' }}>Confirm Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    style={{
                      width: '100%',
                      padding: '0.65rem 0.9rem',
                      fontSize: '0.925rem',
                      border: '1px solid #E2E8F0',
                      borderRadius: '10px',
                      outline: 'none',
                      color: '#0F172A',
                    }}
                  />
                </div>
              </div>

              {/* Seeding Notification Badge */}
              <div
                style={{
                  backgroundColor: '#F0FDF4',
                  border: '1px dashed #10B981',
                  borderRadius: '10px',
                  padding: '0.75rem 1rem',
                  marginBottom: '1.5rem',
                  fontSize: '0.8rem',
                  color: '#0F5132',
                }}
              >
                ✓ Auto-seeds 8 Nigerian SME default categories upon registration (Fuel, Salaries, Transport, Rent, etc.)
              </div>

              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  padding: '0.85rem',
                  fontSize: '1rem',
                  fontWeight: 600,
                  backgroundColor: '#0F5132',
                  color: '#FFFFFF',
                  border: 'none',
                  borderRadius: '10px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justify: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                }}
              >
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                Create SME Account
              </button>
            </form>

            <div
              style={{
                borderTop: '1px solid #E2E8F0',
                marginTop: '1.5rem',
                paddingTop: '1.25rem',
                textAlign: 'center',
                fontSize: '0.9rem',
                color: '#64748B',
              }}
            >
              Already have an account?{' '}
              <button
                onClick={() => setIsRegister(false)}
                style={{
                  color: '#0F5132',
                  fontWeight: 700,
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  fontSize: 'inherit',
                }}
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
