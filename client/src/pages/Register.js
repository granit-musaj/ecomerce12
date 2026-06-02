import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { sq } from '../constants/sq';

export function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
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
      await register(formData.name, formData.email, formData.password, formData.confirmPassword);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || sq.auth.registerFailed);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="text-center mb-8">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-600 text-white text-xl font-bold mb-4">G</span>
          <h1 className="text-2xl font-extrabold text-slate-900">{sq.auth.createAccount}</h1>
          <p className="text-slate-500 text-sm mt-2">{sq.auth.registerSubtitle}</p>
        </div>

        {error && (
          <div className="rounded-xl bg-red-50 border border-red-200 text-red-700 px-4 py-3 text-sm font-medium mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.auth.fullName}</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange} className="input-field" placeholder="Emri Mbiemri" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.auth.email}</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="email@shembull.com" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.auth.password}</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} className="input-field" placeholder="Min. 6 karaktere" required />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">{sq.auth.confirmPassword}</label>
            <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="input-field" placeholder="Përsërit fjalëkalimin" required />
          </div>
          <button type="submit" disabled={loading} className="btn-primary w-full py-3.5">
            {loading ? sq.auth.creatingAccount : sq.auth.createAccount}
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-6">
          {sq.auth.hasAccount}{' '}
          <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">{sq.auth.signIn}</Link>
        </p>
      </div>
    </div>
  );
}
