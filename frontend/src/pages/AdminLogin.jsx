import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { SEO } from '../components/common/SEO';
import { Lock, Mail, ShieldCheck, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const AdminLogin = () => {
  const [email, setEmail] = useState('admin@fatimaclinic.com');
  const [password, setPassword] = useState('admin123');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    const res = await login(email, password);
    if (res.success) {
      navigate('/admin');
    } else {
      setError(res.message || "Invalid login credentials.");
    }
  };

  return (
    <>
      <SEO title="Staff & Doctor Portal Login" />

      <section className="min-h-[80vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#F3FAFA] to-white">
        <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-3xl border border-[#A7E7DD] shadow-xl space-y-6">
          
          <div className="text-center space-y-2">
            <img src="/logo.png" alt="Fatima Clinic" className="h-16 w-auto object-contain mx-auto" />
            <h1 className="text-2xl font-serif font-bold text-[#0B2D58] pt-2">
              Doctor &amp; Admin Portal
            </h1>
            <p className="text-xs text-[#667085]">
              Protected access for Fatima Clinic medical staff &amp; administrators.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs text-center font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1 font-ui">
                Staff Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0B2D58] focus:outline-none focus:ring-2 focus:ring-[#0FA58C]"
                  placeholder="admin@fatimaclinic.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-[#344054] mb-1 font-ui">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm text-[#0B2D58] focus:outline-none focus:ring-2 focus:ring-[#0FA58C]"
                  placeholder="••••••••"
                />
              </div>
            </div>

            <div className="p-3 rounded-lg bg-[#F3FAFA] border border-[#A7E7DD] text-[11px] text-[#667085]">
              <strong>Demo Credentials:</strong><br />
              Email: <code className="text-[#0B2D58] font-bold">admin@fatimaclinic.com</code><br />
              Password: <code className="text-[#0B2D58] font-bold">admin123</code>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-navy w-full py-3 justify-center text-sm shadow-md"
            >
              <span>{loading ? "Authenticating..." : "Sign In to Admin Portal"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link to="/" className="text-xs text-[#0FA58C] font-semibold hover:underline">
              &larr; Return to Patient Website
            </Link>
          </div>

        </div>
      </section>
    </>
  );
};
