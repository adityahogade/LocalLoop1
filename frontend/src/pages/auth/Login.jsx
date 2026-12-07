import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const demoAccounts = [
    {
      role: 'Admin',
      email: 'servicehub055@gmail.com',
      password: 'ServiceHub@123',
      badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    {
      role: 'Customer',
      email: 'basavraj@gmail.com',
      password: '12345678',
      badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
    },
    {
      role: 'Provider',
      email: 'milkprovider@gmail.com',
      password: '12345678',
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
  ];

  const handleCopy = async (value, key) => {
    try {
      if (navigator?.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = value;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'absolute';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleAutofill = (account) => {
    setEmail(account.email);
    setPassword(account.password);
    setError(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      const loggedUser = await login(email, password);
      const userRole = loggedUser?.role?.toLowerCase();

      // Validate if return URL from navigation state matches the newly logged-in user's role
      const rawFrom = location.state?.from?.pathname;
      const isFromValid = (fromPath, role) => {
        if (!fromPath || typeof fromPath !== 'string') return false;
        const path = fromPath.trim();
        if (path === '/login' || path === '/unauthorized' || path === '/') return false;
        if (role === 'admin') return path.startsWith('/admin');
        if (role === 'provider') return path.startsWith('/provider');
        if (role === 'customer') return !path.startsWith('/provider') && !path.startsWith('/admin');
        return false;
      };

      const getDefaultDashboard = (role) => {
        if (role === 'admin') return '/admin/dashboard';
        if (role === 'provider') return '/provider/dashboard';
        return '/';
      };

      const targetPath = isFromValid(rawFrom, userRole)
        ? rawFrom
        : getDefaultDashboard(userRole);

      navigate(targetPath, { replace: true });
    } catch (err) {
      console.error('Login request failed:', err);
      setError(err.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-3xl font-extrabold text-gray-900 font-sans tracking-wide">
          {t('login', { ns: 'common' })} to {t('app_name', { ns: 'common' })}
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10 border border-gray-100">
          {error && (
            <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm font-semibold">
              {error}
            </div>
          )}

          <form className="space-y-6" onSubmit={handleSubmit}>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700">
                {t('email', { ns: 'common' })}
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700">
                {t('password', { ns: 'common' })}
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="appearance-none block w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-blue-500 focus:border-blue-500 text-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm">
                <Link to="/forgot-password" className="font-semibold text-blue-600 hover:text-blue-500">
                  Forgot password?
                </Link>
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={submitting}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-lg shadow-sm text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors"
              >
                {submitting ? 'Signing in...' : t('login', { ns: 'common' })}
              </button>
            </div>
          </form>

          <div className="mt-6 border-t border-gray-200 pt-6">
            <p className="text-center text-sm text-gray-600">
              Need a customer account?{' '}
              <Link to="/register" className="font-semibold text-blue-600 hover:text-blue-500">
                Register as Customer
              </Link>
            </p>
            <p className="text-center text-sm text-gray-600 mt-2">
              Want to sell services?{' '}
              <Link to="/provider-register" className="font-semibold text-blue-600 hover:text-blue-500">
                Register as Provider
              </Link>
            </p>
          </div>

          <div className="mt-6 border-t border-gray-200 pt-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500">
                Demo Credentials
              </h3>
              <span className="text-[11px] text-gray-400">Copy or autofill to test</span>
            </div>

            <div className="space-y-2.5">
              {demoAccounts.map((account) => {
                const emailKey = `${account.role}-email`;
                const passKey = `${account.role}-pass`;

                return (
                  <div
                    key={account.role}
                    className="bg-gray-50 border border-gray-200 rounded-lg p-3 transition-colors hover:border-gray-300"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold border ${account.badgeClass}`}
                      >
                        {account.role}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAutofill(account)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
                      >
                        Autofill
                      </button>
                    </div>

                    <div className="space-y-1 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 truncate text-gray-600">
                          <span className="font-medium text-gray-500">Email: </span>
                          <span className="font-mono text-gray-800">{account.email}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(account.email, emailKey)}
                          className="shrink-0 px-2 py-0.5 rounded text-[11px] font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 transition-colors cursor-pointer"
                          title="Copy email"
                        >
                          {copiedKey === emailKey ? 'Copied!' : 'Copy'}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 truncate text-gray-600">
                          <span className="font-medium text-gray-500">Pass: </span>
                          <span className="font-mono text-gray-800">{account.password}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(account.password, passKey)}
                          className="shrink-0 px-2 py-0.5 rounded text-[11px] font-medium text-gray-600 hover:text-gray-900 bg-white hover:bg-gray-100 border border-gray-200 transition-colors cursor-pointer"
                          title="Copy password"
                        >
                          {copiedKey === passKey ? 'Copied!' : 'Copy'}
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
