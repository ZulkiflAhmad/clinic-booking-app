import React from 'react';
import { FaStar, FaArrowRight } from 'react-icons/fa6';
import { motion } from 'framer-motion';

const DoctorCard = ({ doctor, onClick }) => {
  return (
    <motion.div
      whileHover={{ translateY: -6 }}
      onClick={onClick}
      className="group bg-white rounded-2xl shadow-soft overflow-hidden cursor-pointer hover:shadow-soft-lg transition-all duration-300"
    >
      <div className="relative overflow-hidden">
        <img
          src={doctor.image || 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400&q=80'}
          alt={doctor.name}
          className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        <div className="absolute bottom-3 left-3">
          <span className="px-2.5 py-1 bg-white/90 backdrop-blur-sm text-primary-600 text-xs font-semibold rounded-lg">
            {doctor.specialization}
          </span>
        </div>
      </div>
      <div className="p-5">
        <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-primary-600 transition-colors">
          {doctor.name}
        </h3>
        <p className="text-gray-500 text-sm mb-3">
          {doctor.experience} years experience
        </p>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2 leading-relaxed">
          {doctor.bio}
        </p>
        <div className="flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1.5">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  size={14}
                  className={i < Math.round(doctor.rating) ? 'text-yellow-400' : 'text-gray-200'}
                />
              ))}
            </div>
            <span className="text-xs text-gray-400">({doctor.totalRatings || 0})</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-base font-bold text-primary-600">PKR {doctor.fees}</span>
            <FaArrowRight className="text-xs text-primary-400 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DoctorCard;
