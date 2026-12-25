import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Building2, CheckCircle } from 'lucide-react';
import ThemeToggle from '../components/ThemeToggle';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'Student',
    roomNumber: '',
    contact: ''
  });
  const [error, setError] = useState('');
  const [pendingMessage, setPendingMessage] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isAccessRequestRole = ['Warden', 'Maintenance'].includes(formData.role);
  const isPrivilegedRole = ['Warden', 'Maintenance', 'Admin'].includes(formData.role);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const result = await register(formData);
      if (result?.pending) {
        setPendingMessage(result.message);
      } else {
        navigate('/');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
    }
  };

  // Show success/pending screen
  if (pendingMessage) {
    return (
      <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-[#eef2ff] auth-bg">
        <div className="absolute right-4 top-4">
          <ThemeToggle />
        </div>
        <div className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-[#ffffff] auth-card py-10 px-6 shadow-[0_10px_25px_rgba(0,0,0,0.08)] sm:rounded-[12px] text-center space-y-4 border border-slate-100">
            <div className="flex justify-center">
              <CheckCircle className="h-16 w-16 text-yellow-500" />
            </div>
            <h2 className="text-2xl font-bold text-[#0f172a] auth-text">Request Submitted</h2>
            <p className="text-gray-600 auth-text-muted text-sm leading-relaxed">{pendingMessage}</p>
            <Link
              to="/login"
              className="inline-block mt-4 px-6 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl hover:bg-blue-700 transition-colors"
            >
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-[#eef2ff]">
      <div className="absolute right-4 top-4">
        <ThemeToggle />
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center">
          <div className="bg-blue-600 p-4 rounded-full shadow-sm">
            <Building2 className="h-8 w-8 text-white" />
          </div>
        </div>
        <h2 className="mt-6 text-center text-2xl font-bold text-[#0f172a] auth-text">
          Create a new account
        </h2>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-[#ffffff] auth-card py-8 px-4 shadow-[0_10px_25px_rgba(0,0,0,0.08)] sm:rounded-[12px] sm:px-10 border border-slate-100">
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-md text-sm">
                {error}
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 auth-text-muted">Full Name</label>
              <div className="mt-1">
                <input
                  name="name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 auth-input rounded-xl bg-[#f1f5f9] text-[#0f172a] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 auth-text-muted">Email address</label>
              <div className="mt-1">
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 auth-input rounded-xl bg-[#f1f5f9] text-[#0f172a] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 auth-text-muted">Password</label>
              <div className="mt-1">
                <input
                  name="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 auth-input rounded-xl bg-[#f1f5f9] text-[#0f172a] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 auth-text-muted">I am registering as</label>
              <div className="mt-1">
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="mt-1 block w-full pl-4 pr-10 py-3 border border-slate-200 auth-input rounded-xl bg-[#f1f5f9] text-[#0f172a] focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                >
                  <option value="Student">Student</option>
                  <option value="Warden">Warden</option>
                  <option value="Maintenance">Maintenance Staff</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              {isPrivilegedRole && (
                <p className="mt-2 text-xs text-yellow-700 bg-yellow-50 border border-yellow-200 rounded-md px-3 py-2">
                  Registering as <strong>{formData.role}</strong> requires admin approval. Your account will be reviewed before you can log in.
                </p>
              )}
            </div>

            {/* Student-only fields */}
            {formData.role === 'Student' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-gray-700 auth-text-muted">Room Number</label>
                  <div className="mt-1">
                    <input
                      name="roomNumber"
                      type="text"
                      required
                      value={formData.roomNumber}
                      onChange={handleChange}
                      className="appearance-none block w-full px-4 py-3 border border-slate-200 auth-input rounded-xl bg-[#f1f5f9] text-[#0f172a] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 auth-text-muted">Contact Number</label>
                  <div className="mt-1">
                    <input
                      name="contact"
                      type="text"
                      required
                      value={formData.contact}
                      onChange={handleChange}
                      className="appearance-none block w-full px-4 py-3 border border-slate-200 auth-input rounded-xl bg-[#f1f5f9] text-[#0f172a] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <button
                type="submit"
                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                {isAccessRequestRole ? 'Request for Access' : isPrivilegedRole ? 'Submit Registration Request' : 'Register'}
              </button>
            </div>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 auth-border" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-[#ffffff] auth-card text-gray-500 auth-text-muted">Already have an account?</span>
              </div>
            </div>
            <div className="mt-6 text-center">
              <Link to="/login" className="font-medium text-blue-600 hover:text-blue-500">
                Sign in here
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
