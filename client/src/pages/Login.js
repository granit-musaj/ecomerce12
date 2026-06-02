import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { sq } from '../constants/sq';

export function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || sq.auth.loginFailed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="text-center mb-8">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white text-xl font-bold mb-4">G</span>
          <h1 className="text-2xl font-extrabold text-slate-900">{sq.auth.welcomeBack}</h1>
          <p className="text-slate-500 text-sm mt-2">{sq.auth.signInSubtitle}</p>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-medium mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.auth.email}</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="email@shembull.com" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.auth.password}</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} className="input-field" placeholder="••••••••" required />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
            {loading ? sq.auth.signingIn : sq.auth.signIn}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          {sq.auth.noAccount}{' '}
          <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700">{sq.auth.createOne}</Link>
        </p>
      </div>
    </div>
  );
}
