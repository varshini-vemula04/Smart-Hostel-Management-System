import React, { useContext, useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, ChevronRight, Clock, FileText, PlusCircle } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState({ open: 0, inProgress: 0, resolved: 0, total: 0 });
  const [openComplaints, setOpenComplaints] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const { data } = await axios.get('/api/complaints', config);

        let open = 0;
        let inProgress = 0;
        let resolved = 0;
        const openList = [];

        data.forEach((complaint) => {
          if (complaint.status === 'Open') {
            open += 1;
            openList.push(complaint);
          }
          if (complaint.status === 'In Progress') inProgress += 1;
          if (complaint.status === 'Resolved') resolved += 1;
        });

        setStats({ open, inProgress, resolved, total: data.length });
        setOpenComplaints(openList);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
    };

    fetchStats();
  }, [user.token]);

  const StatCard = ({ title, value, icon: Icon, colorClass, iconBg }) => (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-3 text-3xl font-semibold tracking-tight text-slate-900">{value}</p>
        </div>
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconBg}`}>
          <Icon className={`h-5 w-5 ${colorClass}`} />
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 lg:text-4xl">Welcome back, {user?.name}!</h1>
          </div>
        </div>
      </section>



      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Total Complaints" value={stats.total} icon={FileText} colorClass="text-blue-600" iconBg="bg-blue-50" />
        <StatCard title="Open" value={stats.open} icon={AlertCircle} colorClass="text-red-600" iconBg="bg-red-50" />
        <StatCard title="In Progress" value={stats.inProgress} icon={Clock} colorClass="text-amber-600" iconBg="bg-amber-50" />
        <StatCard title="Resolved" value={stats.resolved} icon={CheckCircle2} colorClass="text-green-600" iconBg="bg-green-50" />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-col gap-1">
          <h2 className="text-xl font-semibold text-slate-900">Quick Actions</h2>

        </div>
        <div className="flex flex-wrap gap-4">
          <Link to="/complaints" className="inline-flex items-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
            View All Complaints
          </Link>
          {user?.role === 'Student' && (
            <Link to="/complaints/new" className="inline-flex items-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
              Submit New Complaint
            </Link>
          )}
        </div>
      </section>


    </div>
  );
};

export default Dashboard;
