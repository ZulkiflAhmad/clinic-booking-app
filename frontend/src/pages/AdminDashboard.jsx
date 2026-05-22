import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaUser, FaCalendar, FaStethoscope, FaClipboardList, FaUserGear, FaFileLines } from 'react-icons/fa6';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { appointmentAPI, doctorAPI } from '../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalAppointments: 0, totalDoctors: 0, pendingAppointments: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [appointmentsRes, doctorsRes] = await Promise.all([
          appointmentAPI.getAppointments({}),
          doctorAPI.getAllDoctors({}),
        ]);
        setStats({
          totalAppointments: appointmentsRes.data.count,
          totalDoctors: doctorsRes.data.count,
          pendingAppointments: appointmentsRes.data.appointments.filter(
            (a) => a.status === 'pending'
          ).length,
        });
      } catch (error) {
        console.error('Error fetching stats:', error);
        toast.error('Failed to load statistics');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: 'Total Appointments', value: stats.totalAppointments, color: 'text-primary-600', bg: 'bg-primary-50', icon: FaCalendar },
    { label: 'Total Doctors', value: stats.totalDoctors, color: 'text-green-600', bg: 'bg-green-50', icon: FaStethoscope },
    { label: 'Pending Approvals', value: stats.pendingAppointments, color: 'text-yellow-600', bg: 'bg-yellow-50', icon: FaClipboardList },
    { label: 'Total Patients', value: '50K+', color: 'text-blue-600', bg: 'bg-blue-50', icon: FaUsers },
  ];

  const managementCards = [
    { title: 'Doctor Management', desc: 'Add, edit, or remove doctors from the system', icon: FaUserGear, color: 'from-blue-500 to-blue-600' },
    { title: 'Appointment Management', desc: 'Review and manage all appointments', icon: FaCalendar, color: 'from-green-500 to-green-600' },
    { title: 'Patient Management', desc: 'View and manage patient records', icon: FaUsers, color: 'from-purple-500 to-purple-600' },
    { title: 'Analytics & Reports', desc: 'View system analytics and reports', icon: FaFileLines, color: 'from-amber-500 to-amber-600' },
  ];

  return (
    <div className="pt-20 pb-20 bg-gray-50 min-h-screen">
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Admin Dashboard</h1>
          <p className="text-gray-500">Manage clinic operations and appointments</p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="relative">
              <div className="w-12 h-12 border-4 border-gray-200 rounded-full" />
              <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin absolute inset-0" />
            </div>
          </div>
        ) : (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid md:grid-cols-4 gap-5 mb-12"
            >
              {statCards.map(({ label, value, color, bg, icon: Icon }) => (
                <div key={label} className="bg-white rounded-2xl shadow-soft p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm font-medium">{label}</p>
                      <h3 className={`text-3xl font-bold mt-1 ${color}`}>{value}</h3>
                    </div>
                    <div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center`}>
                      <Icon className={`text-xl ${color}`} />
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid md:grid-cols-2 gap-6"
            >
              {managementCards.map(({ title, desc, icon: Icon, color }) => (
                <div key={title} className="bg-white rounded-2xl shadow-soft p-6 md:p-8 hover:shadow-soft-lg transition-all">
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 bg-gradient-to-br ${color} rounded-2xl flex items-center justify-center text-white shadow-sm flex-shrink-0`}>
                      <Icon className="text-xl" />
                    </div>
                    <div className="flex-1">
                      <h2 className="text-xl font-bold text-gray-900 mb-2">{title}</h2>
                      <p className="text-gray-500 text-sm mb-4">{desc}</p>
                      <button className="px-5 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 shadow-soft hover:shadow-soft-lg transition-all">
                        Manage
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
