import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaStar, FaArrowLeft, FaGraduationCap, FaClock, FaCalendarDays, FaUserDoctor, FaStethoscope } from 'react-icons/fa6';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { doctorAPI, appointmentAPI } from '../services/api';
import { useAuth } from '../hooks/useAuth';

const DoctorDetail = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({ date: '', time: '', symptoms: '', notes: '' });
  const [bookingLoading, setBookingLoading] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        setLoading(true);
        const response = await doctorAPI.getDoctorById(id);
        setDoctor(response.data.doctor);
      } catch (error) {
        console.error('Error fetching doctor:', error);
        toast.error('Failed to load doctor details');
      } finally {
        setLoading(false);
      }
    };
    fetchDoctor();
  }, [id]);

  const handleBookingChange = (e) => {
    setBooking({ ...booking, [e.target.name]: e.target.value });
  };

  const handleBookAppointment = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      toast.error('Please login to book an appointment');
      navigate('/login');
      return;
    }
    setBookingLoading(true);
    try {
      await appointmentAPI.createAppointment({ doctorId: id, ...booking });
      toast.success('Appointment booked successfully!');
      setBooking({ date: '', time: '', symptoms: '', notes: '' });
      setTimeout(() => navigate('/patient/dashboard'), 2000);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book appointment');
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen bg-gray-50">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-gray-200 rounded-full" />
          <div className="w-16 h-16 border-4 border-primary-500 border-t-transparent rounded-full animate-spin absolute inset-0" />
        </div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="pt-20 min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <FaUserDoctor className="text-3xl text-gray-300" />
          </div>
          <p className="text-xl text-gray-600 font-semibold">Doctor not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 pb-20 bg-gray-50 min-h-screen">
      <ToastContainer />
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <button
          onClick={() => navigate('/doctors')}
          className="flex items-center gap-2 text-gray-500 hover:text-primary-600 mb-6 font-medium text-sm transition-colors group"
        >
          <FaArrowLeft className="text-xs group-hover:-translate-x-0.5 transition-transform" />
          Back to Doctors
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-soft p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row gap-6 mb-8">
                <img
                  src={doctor.image || 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80'}
                  alt={doctor.name}
                  className="w-28 h-28 md:w-36 md:h-36 rounded-2xl object-cover shadow-soft"
                />
                <div className="flex-1">
                  <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-1">{doctor.name}</h1>
                  <div className="flex items-center gap-2 mb-3">
                    <FaStethoscope className="text-primary-500 text-sm" />
                    <span className="text-primary-600 font-semibold">{doctor.specialization}</span>
                  </div>
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className={i < Math.round(doctor.rating) ? 'text-yellow-400' : 'text-gray-200'} />
                      ))}
                      <span className="text-gray-500 text-sm ml-1">({doctor.totalRatings || 0})</span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <span className="text-gray-600 text-sm"><strong>{doctor.experience}</strong> years experience</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-primary-600 font-bold text-lg">PKR {doctor.fees}</span>
                  </div>
                </div>
              </div>

              {doctor.bio && (
                <div className="mb-8 pb-8 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-gray-900 mb-3">About</h2>
                  <p className="text-gray-600 leading-relaxed">{doctor.bio}</p>
                </div>
              )}

              {doctor.qualifications?.length > 0 && (
                <div className="mb-8 pb-8 border-b border-gray-100">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">
                    <FaGraduationCap className="inline mr-2 text-primary-500" />
                    Qualifications
                  </h2>
                  <div className="space-y-3">
                    {doctor.qualifications.map((qual, index) => (
                      <div key={index} className="bg-gradient-to-r from-primary-50 to-blue-50 p-4 rounded-xl border border-primary-100">
                        <p className="font-bold text-gray-900">{qual.degree}</p>
                        <p className="text-gray-600 text-sm">{qual.institute}</p>
                        <p className="text-gray-400 text-xs mt-0.5">{qual.year}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-4">
                  <FaClock className="inline mr-2 text-primary-500" />
                  Availability
                </h2>
                <div className="flex flex-wrap gap-2 mb-4">
                  {doctor.availableDays?.length > 0 ? (
                    doctor.availableDays.map((day) => (
                      <span key={day} className="px-3 py-1.5 bg-green-50 text-green-700 rounded-lg text-sm font-medium border border-green-200">
                        {day}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-400 text-sm">No availability listed</span>
                  )}
                </div>
                {doctor.availableTimeSlots?.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold text-gray-700 mb-2">Time Slots:</p>
                    <div className="flex flex-wrap gap-2">
                      {doctor.availableTimeSlots.map((slot, index) => (
                        <span key={index} className="px-3 py-1.5 bg-blue-50 text-blue-700 rounded-lg text-sm border border-blue-200">
                          {slot.startTime} - {slot.endTime}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <div className="bg-white rounded-2xl shadow-soft p-6 md:p-8 sticky top-24">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-xl flex items-center justify-center text-white shadow-sm">
                  <FaCalendarDays className="text-sm" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Book Appointment</h2>
              </div>

              <form onSubmit={handleBookAppointment} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Date</label>
                  <input
                    type="date"
                    name="date"
                    value={booking.date}
                    onChange={handleBookingChange}
                    required
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-primary-500 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Time</label>
                  <input
                    type="time"
                    name="time"
                    value={booking.time}
                    onChange={handleBookingChange}
                    required
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-primary-500 transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Symptoms</label>
                  <textarea
                    name="symptoms"
                    value={booking.symptoms}
                    onChange={handleBookingChange}
                    placeholder="Describe your symptoms..."
                    rows="2"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-primary-500 transition-colors text-sm resize-none"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Additional Notes</label>
                  <textarea
                    name="notes"
                    value={booking.notes}
                    onChange={handleBookingChange}
                    placeholder="Any additional information..."
                    rows="2"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:bg-white focus:border-primary-500 transition-colors text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={bookingLoading || !isAuthenticated}
                  className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-xl hover:from-primary-600 hover:to-primary-700 shadow-soft hover:shadow-soft-lg transition-all duration-200 disabled:opacity-50"
                >
                  {bookingLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Booking...
                    </span>
                  ) : (
                    'Book Appointment'
                  )}
                </button>
              </form>

              {!isAuthenticated && (
                <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-xl text-center">
                  <p className="text-sm text-amber-700 font-medium">
                    Please <button onClick={() => navigate('/login')} className="text-amber-800 underline font-semibold">login</button> to book an appointment
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetail;
