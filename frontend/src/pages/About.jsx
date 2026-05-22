import React from 'react';
import { motion } from 'framer-motion';
import { FaHeartPulse, FaHandHoldingHeart, FaShieldHeart, FaLightbulb, FaArrowRight } from 'react-icons/fa6';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="pt-20 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-semibold text-primary-500 uppercase tracking-wider">About Us</span>
          <h1 className="text-4xl md:text-5xl font-bold mt-3 text-gray-900">About MediCare</h1>
          <p className="text-xl text-gray-500 mt-3 max-w-2xl mx-auto">
            Your trusted platform for healthcare appointments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-secondary-500/20 rounded-3xl blur-3xl" />
            <div className="relative bg-gradient-to-br from-primary-600 to-secondary-600 rounded-3xl p-12 md:p-16 text-white overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative">
                <FaHeartPulse className="text-6xl mb-6 opacity-80" />
                <h3 className="text-2xl font-bold mb-3">Quality Healthcare at Your Fingertips</h3>
                <p className="text-blue-100 leading-relaxed">
                  We're on a mission to make healthcare accessible to everyone, anytime, anywhere.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              At MediCare, we believe healthcare should be accessible to everyone, anytime, anywhere. Our mission is to revolutionize the way patients book appointments and connect with healthcare professionals.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              We leverage cutting-edge technology to make the appointment booking process simple, transparent, and efficient for both patients and doctors.
            </p>

            <h3 className="text-xl font-bold text-gray-900 mb-4">Our Values</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: FaHandHoldingHeart, label: 'Patient-Centric', color: 'from-blue-500 to-blue-600' },
                { icon: FaShieldHeart, label: 'Quality Care', color: 'from-green-500 to-green-600' },
                { icon: FaShieldHeart, label: 'Trust & Transparency', color: 'from-purple-500 to-purple-600' },
                { icon: FaLightbulb, label: 'Innovation', color: 'from-amber-500 to-amber-600' },
              ].map(({ icon: Icon, label, color }) => (
                <div key={label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className={`w-10 h-10 bg-gradient-to-br ${color} rounded-xl flex items-center justify-center text-white shadow-sm flex-shrink-0`}>
                    <Icon className="text-sm" />
                  </div>
                  <span className="text-sm font-semibold text-gray-700">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-primary-600 to-secondary-600 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Why Choose MediCare?</h2>
            <p className="text-blue-100 mb-10 max-w-2xl mx-auto">
              We're committed to providing the best healthcare experience for our patients.
            </p>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { title: '500+ Doctors', desc: 'Qualified and experienced healthcare professionals' },
                { title: '50K+ Patients', desc: 'Trusted by thousands of satisfied patients' },
                { title: '24/7 Support', desc: 'Always here to help with your healthcare needs' },
              ].map((item) => (
                <div key={item.title} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                  <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-blue-100 text-sm">{item.desc}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <Link
                to="/doctors"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-primary-600 font-bold rounded-xl hover:bg-gray-100 shadow-xl transition-all duration-300 group"
              >
                Find a Doctor
                <FaArrowRight className="text-sm group-hover:translate-x-0.5 transition-transform" />
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
