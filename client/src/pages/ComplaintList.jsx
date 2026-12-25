import React, { useCallback, useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { AlertCircle, CheckCircle2, ChevronDown, ChevronUp, Clock, RefreshCw } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';
import { getCategoryLabel, getCategorySpeciality, WARDEN_ONLY_CATEGORIES } from '../utils/categories';
import { Input, PageHeader, Select, SurfaceCard } from '../components/DashboardUI';

const StatusIcon = ({ status }) => {
  if (status === 'Resolved') return <CheckCircle2 className="h-5 w-5 text-green-500" />;
  if (status === 'In Progress') return <Clock className="h-5 w-5 text-yellow-500" />;
  return <AlertCircle className="h-5 w-5 text-red-500" />;
};

const StatusBadge = ({ status }) => {
  const colors = {
    Open: 'bg-rose-50 text-rose-600 border border-rose-100',
    'In Progress': 'bg-amber-50 text-amber-600 border border-amber-100',
    Resolved: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
  };

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${colors[status]}`}>
      {status}
    </span>
  );
};

const ComplaintCard = ({ complaint, user, staffList, onStatusUpdate, onAssign }) => (
  <li>
    <div className="px-4 py-4 transition-colors hover:bg-slate-50 sm:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <StatusIcon status={complaint.status} />
          <p className="truncate text-sm font-medium capitalize text-blue-600">
            {getCategoryLabel(complaint.type)}
          </p>
          <StatusBadge status={complaint.status} />
        </div>
        <div className="ml-2 flex-shrink-0">
          <p className="text-sm text-slate-500">Room {complaint.roomNumber}</p>
        </div>
      </div>

      <div className="mt-2 sm:flex sm:justify-between">
        <div className="sm:flex">
          <p className="text-sm text-slate-900">{complaint.description}</p>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-4 text-sm text-slate-500 sm:mt-0">
          <p>Created: {new Date(complaint.createdAt).toLocaleDateString()}</p>

          {(user.role === 'Warden' || user.role === 'Admin') && complaint.status === 'Open' && (
            <div className="flex flex-wrap items-center gap-2">
              {WARDEN_ONLY_CATEGORIES.includes(complaint.type) ? (
                <>
                  <span className="rounded-md border border-blue-200 bg-blue-50 px-2 py-1 text-xs text-blue-600">
                    Warden/Admin action required - no staff assignment needed.
                  </span>
                  <button
                    type="button"
                    onClick={() => onStatusUpdate(complaint._id, 'In Progress')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    Mark In Progress
                  </button>
                </>
              ) : (
                <>
                  <Select
                    className="py-2 sm:text-sm"
                    onChange={(e) => onAssign(complaint._id, e.target.value)}
                    defaultValue=""
                  >
                    <option value="" disabled>Assign Staff</option>
                    {staffList
                      .filter((s) => !s.speciality || s.speciality === getCategorySpeciality(complaint.type))
                      .map((staff) => (
                        <option key={staff._id} value={staff._id}>
                          {staff.name}{staff.speciality ? ` (${staff.speciality})` : ''}
                        </option>
                      ))}
                  </Select>
                  <button
                    type="button"
                    onClick={() => onStatusUpdate(complaint._id, 'In Progress')}
                    className="text-sm font-medium text-blue-600 hover:text-blue-800"
                  >
                    Mark In Progress
                  </button>
                </>
              )}
            </div>
          )}

          {(user.role === 'Warden' || user.role === 'Admin') && complaint.status === 'In Progress' && (
            <button
              type="button"
              onClick={() => onStatusUpdate(complaint._id, 'Resolved')}
              className="text-sm font-medium text-green-600 hover:text-green-800"
            >
              Mark Resolved
            </button>
          )}

          {user.role === 'Maintenance' && complaint.status === 'In Progress' && (
            <div className="mt-2 flex w-full flex-col gap-2 sm:w-auto">
              <input
                type="text"
                placeholder="Add maintenance notes..."
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                id={`notes-${complaint._id}`}
              />
              <button
                type="button"
                onClick={() => {
                  const notes = document.getElementById(`notes-${complaint._id}`)?.value || '';
                  onStatusUpdate(complaint._id, 'Resolved', notes);
                }}
                className="self-end text-sm font-medium text-green-600 hover:text-green-800"
              >
                Mark Resolved
              </button>
            </div>
          )}
        </div>
      </div>

      {user.role !== 'Student' && (
        <div className="mt-2 flex flex-wrap justify-between gap-1 border-t border-slate-200 pt-2 text-xs text-slate-500">
          {complaint.studentId && (
            <span>Submitted by: <span className="font-medium text-slate-900">{complaint.studentId.name}</span></span>
          )}
          {complaint.assignedTo && (
            <span className="font-medium text-blue-600">Assigned to: {complaint.assignedTo.name}</span>
          )}
        </div>
      )}

      {complaint.maintenanceNotes && (
        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-2 text-xs text-slate-600">
          <strong>Maintenance Note:</strong> {complaint.maintenanceNotes}
        </div>
      )}
    </div>
  </li>
);

const StatusSection = ({ title, items, defaultOpen = false, headerColor, user, staffList, onStatusUpdate, onAssign, searchQuery }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  const filtered = items.filter(
    (complaint) =>
      complaint.roomNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (complaint.studentId?.name || '').toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <SurfaceCard className="mb-4 overflow-hidden p-0 border-slate-200">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex w-full items-center justify-between px-6 py-4 transition-colors hover:bg-slate-50 bg-white"
      >
        <span className="text-md flex items-center gap-2 font-semibold text-slate-800">
          {title}
          <span className={`inline-flex items-center justify-center rounded-full px-2 py-0.5 text-xs font-medium ${headerColor.badge}`}>
            {items.length}
          </span>
        </span>
        {isOpen ? <ChevronUp className="h-5 w-5 text-slate-400" /> : <ChevronDown className="h-5 w-5 text-slate-400" />}
      </button>

      {isOpen && (
        <div className="border-t">
          {filtered.length === 0 ? (
            <p className="px-6 py-6 text-center text-sm text-slate-500">No {title.toLowerCase()} found.</p>
          ) : (
            <ul className="divide-y divide-slate-200">
              {filtered.map((complaint) => (
                <ComplaintCard
                  key={complaint._id}
                  complaint={complaint}
                  user={user}
                  staffList={staffList}
                  onStatusUpdate={onStatusUpdate}
                  onAssign={onAssign}
                />
              ))}
            </ul>
          )}
        </div>
      )}
    </SurfaceCard>
  );
};

const ComplaintList = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [staffList, setStaffList] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);
  const { user } = useContext(AuthContext);

  const fetchStaff = useCallback(async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/users?role=Maintenance', config);
      setStaffList(data);
    } catch (error) {
      console.error('Error fetching staff', error);
    }
  }, [user]);

  const fetchComplaints = useCallback(async (silent = false) => {
    try {
      if (!silent) setLoading(true);
      else setRefreshing(true);

      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('/api/complaints', config);
      setComplaints(data);
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Error fetching complaints', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useEffect(() => {
    fetchComplaints();
    if (user?.role === 'Warden' || user?.role === 'Admin') {
      fetchStaff();
    }
  }, [fetchComplaints, fetchStaff, user?.role]);

  useEffect(() => {
    const interval = setInterval(() => fetchComplaints(true), 30000);
    return () => clearInterval(interval);
  }, [fetchComplaints]);

  const handleStatusUpdate = async (id, status, notes = undefined) => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const payload = { status };
      if (notes !== undefined) payload.maintenanceNotes = notes;
      await axios.put(`/api/complaints/${id}/status`, payload, config);
      fetchComplaints(true);
    } catch (error) {
      console.error('Error updating status', error);
      alert('Failed to update status. Please try again.');
    }
  };

  const handleAssign = async (id, staffId) => {
    if (!staffId) return;
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      await axios.post(`/api/complaints/${id}/assign`, { staffId }, config);
      fetchComplaints(true);
    } catch (error) {
      console.error('Error assigning task', error);
      alert('Failed to assign complaint. Please try again.');
    }
  };

  if (loading) return <div className="py-10 text-center">Loading...</div>;

  const open = complaints.filter((c) => c.status === 'Open');
  const inProgress = complaints.filter((c) => c.status === 'In Progress');
  const resolved = complaints.filter((c) => c.status === 'Resolved');

  const sharedSectionProps = { user, staffList, onStatusUpdate: handleStatusUpdate, onAssign: handleAssign, searchQuery };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <PageHeader
        eyebrow={user?.role === 'Student' ? 'Student Panel' : 'Workspace'}
        title="Complaints"
      />

      <SurfaceCard className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <h3 className="text-lg leading-6 font-medium text-slate-900">Complaints</h3>
          {lastUpdated && (
            <span className="text-xs text-slate-400">
              Updated {lastUpdated.toLocaleTimeString()}
            </span>
          )}
          <button
            type="button"
            onClick={() => fetchComplaints(true)}
            disabled={refreshing}
            title="Refresh complaints"
            className="rounded-full p-1 text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-600 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
        <Input
          type="text"
          placeholder="Search by room, type or student name..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="sm:w-72"
        />
      </SurfaceCard>

      {complaints.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white py-10 text-center text-slate-500 shadow-sm">
          No complaints found.
        </div>
      ) : (
        <>
          <StatusSection
            title="Open Complaints"
            items={open}
            defaultOpen
            headerColor={{ badge: 'bg-rose-50 text-rose-600 border border-rose-100' }}
            {...sharedSectionProps}
          />
          <StatusSection
            title="In Progress"
            items={inProgress}
            defaultOpen
            headerColor={{ badge: 'bg-amber-50 text-amber-600 border border-amber-100' }}
            {...sharedSectionProps}
          />
          <StatusSection
            title="Resolved Complaints"
            items={resolved}
            defaultOpen={false}
            headerColor={{ badge: 'bg-emerald-50 text-emerald-600 border border-emerald-100' }}
            {...sharedSectionProps}
          />
        </>
      )}
    </div>
  );
};

export default ComplaintList;
