import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const { register, loading, error, clearError, user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [fieldErrors, setFieldErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // ✅ Navigate only AFTER user state is confirmed in context
  useEffect(() => {
    if (submitted && user) {
      navigate('/', { replace: true });
    }
  }, [user, submitted, navigate]);

  const handleChange = (e) => {
    clearError();
    setFieldErrors((prev) => ({ ...prev, [e.target.name]: '' }));
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim())    errs.name     = 'Name is required';
    if (!form.email.trim())   errs.email    = 'Email is required';
    if (!form.password)       errs.password = 'Password is required';
    if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setFieldErrors(errs); return; }
    setSubmitted(false);
    const result = await register(form.name.trim(), form.email.trim(), form.password);
    if (result.success) setSubmitted(true);
  };

  const inputClass = (field) => `input-field${fieldErrors[field] ? ' border-red-400' : ''}`;

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-12"
         style={{ background: 'linear-gradient(135deg, #e8ecf3 0%, #fdf7ef 100%)' }}>
      <div className="w-full max-w-md">

        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-4"
               style={{ backgroundColor: '#1A3263' }}>
            <span className="text-3xl">✅</span>
          </div>
          <h1 className="text-2xl font-bold" style={{ color: '#1A3263' }}>Create your account</h1>
          <p className="text-sm mt-1" style={{ color: '#4d74ab' }}>Start organising your tasks for free</p>
        </div>

        <div className="rounded-2xl p-8 shadow-sm border" style={{ backgroundColor: '#ffffff', borderColor: '#dde3ee' }}>
          {error && (
            <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 mb-6 text-sm animate-fade-in">
              <svg className="w-4 h-4 mt-0.5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm-1-9v4a1 1 0 102 0V9a1 1 0 10-2 0zm1-4a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
              </svg>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {[
              { name: 'name',     label: 'Full Name',       type: 'text',     placeholder: 'Muthu',           ac: 'name' },
              { name: 'email',    label: 'Email Address',   type: 'email',    placeholder: 'Muthu@example.com',   ac: 'email' },
            ].map(({ name, label, type, placeholder, ac }) => (
              <div key={name}>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#1A3263' }}>{label}</label>
                <input name={name} type={type} value={form[name]} onChange={handleChange}
                  placeholder={placeholder} autoComplete={ac} className={inputClass(name)} />
                {fieldErrors[name] && <p className="mt-1 text-xs text-red-500">{fieldErrors[name]}</p>}
              </div>
            ))}

            {['password', 'confirm'].map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium mb-1.5" style={{ color: '#1A3263' }}>
                  {field === 'password' ? 'Password' : 'Confirm Password'}
                </label>
                <div className="relative">
                  <input name={field} type={showPass ? 'text' : 'password'}
                    value={form[field]} onChange={handleChange}
                    placeholder={field === 'password' ? 'Min 6 characters' : 'Re-enter your password'}
                    autoComplete="new-password" className={`${inputClass(field)} pr-10`} />
                  {field === 'password' && (
                    <button type="button" onClick={() => setShowPass(!showPass)}
                      className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: '#4d74ab' }} tabIndex={-1}>
                      {showPass
                        ? <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" /></svg>
                        : <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                      }
                    </button>
                  )}
                </div>
                {fieldErrors[field] && <p className="mt-1 text-xs text-red-500">{fieldErrors[field]}</p>}
              </div>
            ))}

            <button type="submit" disabled={loading}
              className="w-full mt-2 flex items-center justify-center gap-2 py-2.5 rounded-lg font-semibold text-sm transition-all duration-150 disabled:opacity-50"
              style={{ backgroundColor: '#1A3263', color: '#EFD2B0' }}
              onMouseOver={e => { if (!loading) e.currentTarget.style.backgroundColor = '#142755'; }}
              onMouseOut={e => e.currentTarget.style.backgroundColor = '#1A3263'}
            >
              {loading ? (
                <><svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" /></svg>Creating account...</>
              ) : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm mt-6" style={{ color: '#4d74ab' }}>
            Already have an account?{' '}
            <Link to="/login" className="font-semibold hover:underline" style={{ color: '#1A3263' }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;