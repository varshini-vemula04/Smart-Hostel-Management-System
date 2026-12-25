import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { COMPLAINT_CATEGORIES, WARDEN_ONLY_CATEGORIES, normalizeComplaintCategory } from '../utils/categories';
import { PageHeader, Select, SurfaceCard, Textarea } from '../components/DashboardUI';

const ComplaintForm = () => {
  const [formData, setFormData] = useState({
    type: 'electrical',
    description: '',
  });
  const [error, setError] = useState('');
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post('/api/complaints', {
        ...formData,
        type: normalizeComplaintCategory(formData.type),
      }, config);
      navigate('/complaints');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit complaint');
    }
  };

  const isWardenOnly = WARDEN_ONLY_CATEGORIES.includes(formData.type);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader
        eyebrow="Student Panel"
        title="New Complaint"
      />

      <SurfaceCard>
        <form className="space-y-5" onSubmit={handleSubmit}>
          {error && (
            <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700">Complaint Category</label>
            <Select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="mt-2"
            >
              {COMPLAINT_CATEGORIES.map((cat) => (
                <option key={cat.value} value={cat.value}>
                  {cat.label}
                </option>
              ))}
            </Select>
          </div>

          {isWardenOnly && (
            <div className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700">
              <span className="text-lg leading-tight">i</span>
              <span>
                <strong>{COMPLAINT_CATEGORIES.find((c) => c.value === formData.type)?.label}</strong> complaints are handled directly by the Warden/Admin and will not be assigned to maintenance staff.
              </span>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700">Description</label>
            <div className="mt-2">
              <Textarea
                name="description"
                rows={5}
                required
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe the issue in detail..."
              />
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            >
              Submit Complaint
            </button>
          </div>
        </form>
      </SurfaceCard>
    </div>
  );
};

export default ComplaintForm;
