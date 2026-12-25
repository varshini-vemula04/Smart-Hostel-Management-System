import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { CheckCircle2, ChevronDown, ChevronUp, Clock, Search, Trash2, Users, XCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { SPECIALITIES } from '../utils/categories';
import { Input, PageHeader, Select, SurfaceCard } from '../components/DashboardUI';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [pendingUsers, setPendingUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useContext(AuthContext);

  const fetchAll = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const [usersRes, pendingRes] = await Promise.all([
        axios.get('/api/users', config),
        axios.get('/api/users/pending', config),
      ]);
      setUsers(usersRes.data);
      setPendingUsers(pendingRes.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch users');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`/api/users/${id}`, config);
        fetchAll();
      } catch (err) {
        alert('Failed to delete user');
      }
    }
  };

  const handleRoleChange = async (id, newRole) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/users/${id}/role`, { role: newRole }, config);
      fetchAll();
    } catch (err) {
      alert('Failed to update role');
    }
  };

  const handleSpecialityChange = async (id, speciality) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/users/${id}/speciality`, { speciality }, config);
      fetchAll();
    } catch (err) {
      alert('Failed to update speciality');
    }
  };

  const handleApprove = async (id) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.put(`/api/users/${id}/approve`, {}, config);
      fetchAll();
    } catch (err) {
      alert('Failed to approve user');
    }
  };

  const handleReject = async (id) => {
    if (window.confirm('Reject this registration request?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`/api/users/${id}/reject`, config);
        fetchAll();
      } catch (err) {
        alert('Failed to reject user');
      }
    }
  };

  if (loading) return <div className="py-10 text-center">Loading users...</div>;

  const students = users.filter((u) => u.role === 'Student');
  const wardens = users.filter((u) => u.role === 'Warden');
  const maintenance = users.filter((u) => u.role === 'Maintenance');

  const PendingBox = () => {
    const [isOpen, setIsOpen] = useState(true);
    if (pendingUsers.length === 0) return null;

    return (
      <SurfaceCard className="mb-4 overflow-hidden border-2 border-amber-300 p-0">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between bg-amber-50 px-6 py-4 transition-colors hover:bg-amber-100"
        >
          <span className="flex items-center gap-2 text-lg font-semibold text-amber-800">
            <Clock className="h-5 w-5" />
            Pending Approvals
            <span className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-amber-500 text-xs font-bold text-white">
              {pendingUsers.length}
            </span>
          </span>
          {isOpen ? <ChevronUp className="h-5 w-5 text-amber-600" /> : <ChevronDown className="h-5 w-5 text-amber-600" />}
        </button>

        {isOpen && (
          <div className="overflow-x-auto border-t border-amber-200">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Name</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Email</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Requested Role</th>
                  <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 bg-white">
                {pendingUsers.map((u) => (
                  <tr key={u._id} className="transition hover:bg-slate-50">
                    <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">{u.name}</td>
                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">{u.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                        {u.requestedRole}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <div className="flex justify-end gap-3">
                        <button onClick={() => handleApprove(u._id)} className="inline-flex items-center gap-1 text-sm font-medium text-green-600 hover:text-green-700">
                          <CheckCircle2 className="h-4 w-4" /> Approve
                        </button>
                        <button onClick={() => handleReject(u._id)} className="inline-flex items-center gap-1 text-sm font-medium text-red-600 hover:text-red-700">
                          <XCircle className="h-4 w-4" /> Reject
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </SurfaceCard>
    );
  };

  const AccordionBox = ({ title, dataList }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredList = dataList.filter(
      (u) =>
        u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase()),
    );

    return (
      <SurfaceCard className="mb-4 overflow-hidden p-0">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex w-full items-center justify-between px-6 py-4 transition-colors hover:bg-slate-50"
        >
          <span className="text-lg font-medium text-slate-900">
            {title} ({dataList.length})
          </span>
          {isOpen ? <ChevronUp className="h-5 w-5 text-slate-400" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
        </button>

        {isOpen && (
          <div className="border-t border-slate-200">
            <div className="border-b border-slate-200 bg-white p-4">
              <div className="relative w-full sm:w-80">
                <Search className="pointer-events-none absolute inset-y-0 left-3 my-auto h-4 w-4 text-slate-400" />
                <Input
                  type="text"
                  placeholder={`Search in ${title}...`}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            <div className="overflow-x-auto bg-white">
              <table className="min-w-full divide-y divide-slate-200">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Email</th>
                    <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filteredList.length === 0 ? (
                    <tr>
                      <td colSpan={3} className="px-6 py-4 text-center text-sm text-slate-500">
                        No {title.toLowerCase()} found.
                      </td>
                    </tr>
                  ) : (
                    filteredList.map((u) => (
                      <tr key={u._id} className="transition hover:bg-slate-50">
                        <td className="whitespace-nowrap px-6 py-4 text-sm font-medium text-slate-900">{u.name}</td>
                        <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-500">{u.email}</td>
                        <td className="whitespace-nowrap px-6 py-4 text-right text-sm font-medium">
                          <button
                            onClick={() => handleDelete(u._id)}
                            className="text-red-600 transition-colors hover:text-red-700"
                            title="Delete user"
                          >
                            <Trash2 className="inline h-5 w-5" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </SurfaceCard>
    );
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">


      <SurfaceCard className="flex items-center justify-between p-4 sm:px-6">
        <h3 className="flex items-center gap-2 text-lg font-medium text-slate-900">
          <Users className="h-5 w-5 text-blue-600" />
          Manage Users
        </h3>
        {error && <span className="text-sm text-red-500">{error}</span>}
      </SurfaceCard>

      <PendingBox />

      <div>
        {users.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white py-10 text-center text-slate-500 shadow-sm">
            No approved users found.
          </div>
        ) : (
          <div className="space-y-4">
            <AccordionBox title="Students" dataList={students} />
            <AccordionBox title="Wardens" dataList={wardens} />
            <AccordionBox title="Maintenance Staff" dataList={maintenance} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminUsers;
