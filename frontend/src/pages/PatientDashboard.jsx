import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendar, FaTrash, FaCheck, FaPlus, FaUserDoctor } from 'react-icons/fa6';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { appointmentAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const statusStyles = {
  confirmed: 'bg-green-50 text-green-700 border border-green-200',
  pending: 'bg-yellow-50 text-yellow-700 border border-yellow-200',
  completed: 'bg-blue-50 text-blue-700 border border-blue-200',
  cancelled: 'bg-red-50 text-red-700 border border-red-200',
};

const PatientDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        setLoading(true);
        const response = await appointmentAPI.getPatientAppointments();
        setAppointments(response.data.appointments);
      } catch (error) {
        console.error('Error fetching appointments:', error);
        toast.error('Failed to load appointments');
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  const handleCancelAppointment = async (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await appointmentAPI.cancelAppointment(appointmentId, {
          cancellationReason: 'Cancelled by patient',
        });
        setAppointments((prev) =>
          prev.map((apt) =>
            apt._id === appointmentId ? { ...apt, status: 'cancelled' } : apt
          )
        );
        toast.success('Appointment cancelled successfully');
      } catch (error) {
        toast.error('Failed to cancel appointment');
      }
    }
  };

  const stats = [
    { label: 'Total Appointments', value: appointments.length, color: 'text-primary-600', bg: 'bg-primary-50', icon: FaCalendar },
    { label: 'Upcoming', value: appointments.filter((a) => a.status === 'confirmed').length, color: 'text-green-600', bg: 'bg-green-50', icon: FaCheck },
    { label: 'Completed', value: appointments.filter((a) => a.status === 'completed').length, color: 'text-blue-600', bg: 'bg-blue-50', icon: FaCheck },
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
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-1">Patient Dashboard</h1>
          <p className="text-gray-500">Welcome back, <span className="font-semibold text-gray-700">{user?.name}</span>!</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid md:grid-cols-3 gap-5 mb-8"
        >
          {stats.map(({ label, value, color, bg, icon: Icon }) => (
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
          className="bg-white rounded-2xl shadow-soft p-6 md:p-8"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">My Appointments</h2>
            <button
              onClick={() => navigate('/doctors')}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 shadow-soft hover:shadow-soft-lg transition-all"
            >
              <FaPlus className="text-xs" /> Book New
            </button>
          </div>

          {loading ? (
            <div className="flex justify-center items-center h-64">
              <div className="relative">
                <div className="w-12 h-12 border-4 border-gray-200 rounded-full" />
                <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin absolute inset-0" />
              </div>
            </div>
          ) : appointments.length > 0 ? (
            <div className="space-y-4">
              {appointments.map((appointment) => (
                <motion.div
                  key={appointment.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="border border-gray-100 rounded-xl p-5 hover:shadow-soft transition-all duration-200"
                >
                  <div className="flex flex-col md:flex-row md:items-center gap-4">
                    <div className="flex-1 grid md:grid-cols-3 gap-4">
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Doctor</p>
                        <div className="flex items-center gap-2">
                          <FaUserDoctor className="text-primary-500 text-sm" />
                          <p className="font-semibold text-gray-900">{appointment.doctorName}</p>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Date & Time</p>
                        <p className="font-medium text-gray-700 text-sm">
                          {appointment.date} at {appointment.time}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-400 font-medium uppercase tracking-wider mb-1">Status</p>
                        <span className={`inline-block px-3 py-1 rounded-lg text-xs font-semibold ${statusStyles[appointment.status] || 'bg-gray-50 text-gray-700 border border-gray-200'}`}>
                          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
                        </span>
                      </div>
                    </div>
                    {appointment.status !== 'cancelled' && appointment.status !== 'completed' && (
                      <button
                        onClick={() => handleCancelAppointment(appointment.id)}
                        className="flex items-center gap-1.5 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors text-sm font-medium whitespace-nowrap"
                      >
                        <FaTrash className="text-xs" /> Cancel
                      </button>
                    )}
                  </div>

                  {appointment.symptoms && (
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <p className="text-sm text-gray-600">
                        <span className="font-medium text-gray-700">Symptoms:</span> {appointment.symptoms}
                      </p>
                    </div>
                  )}

                  {appointment.doctorNotes && (
                    <div className="mt-3 bg-gradient-to-r from-blue-50 to-primary-50 p-4 rounded-xl border border-blue-100">
                      <p className="text-sm font-semibold text-blue-900 mb-1">Doctor's Notes:</p>
                      <p className="text-sm text-blue-800">{appointment.doctorNotes}</p>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaCalendar className="text-3xl text-gray-300" />
              </div>
              <p className="text-xl text-gray-600 font-semibold mb-2">No appointments yet</p>
              <p className="text-gray-400 text-sm mb-6">Book your first appointment with a trusted doctor</p>
              <button
                onClick={() => navigate('/doctors')}
                className="px-6 py-2.5 bg-primary-500 text-white rounded-xl hover:bg-primary-600 transition-colors text-sm font-semibold"
              >
                Book Your First Appointment
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default PatientDashboard;
