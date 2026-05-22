import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaHeartPulse, FaMapLocationDot, FaPhone, FaEnvelope, FaClock } from 'react-icons/fa6';
const Footer = () => {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 py-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="bg-gradient-to-br from-secondary-500 to-secondary-600 p-2 rounded-lg">
                <FaHeartPulse className="text-dark text-lg" />
              </div>
              <span className="font-bold text-xl bg-gradient-to-r from-secondary-400 to-secondary-500 bg-clip-text text-transparent">
                MediCare
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
              Quality healthcare at your fingertips. We connect patients with trusted doctors, making appointment booking simple and convenient.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FaFacebook, href: '#' },
                { icon: FaTwitter, href: '#' },
                { icon: FaInstagram, href: '#' },
                { icon: FaLinkedin, href: '#' },
              ].map(({ icon: Icon, href }, i) => (
                <a
                  key={i}
                  href={href}
                  className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-800 text-gray-400 hover:bg-secondary-500 hover:text-dark transition-all duration-200"
                >
                  <Icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/doctors', label: 'Find Doctors' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-400 hover:text-secondary-400 transition-colors text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Services</h3>
            <ul className="space-y-3">
              {[
                { to: '/doctors?spec=General%20Checkup', label: 'General Checkup' },
                { to: '/doctors?spec=Dental%20Care', label: 'Dental Care' },
                { to: '/doctors?spec=Cardiology', label: 'Cardiology' },
                { to: '/doctors?spec=Neurology', label: 'Neurology' },
              ].map(({ to, label }) => (
                <li key={label}>
                  <Link to={to} className="text-gray-400 hover:text-secondary-400 transition-colors text-sm">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-gray-400 text-sm">
                <FaMapLocationDot className="mt-0.5 text-secondary-500 text-xs" />
                <span>BZU Multan, Punjab, Pakistan</span>
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 text-sm">
                <FaPhone className="text-secondary-500 text-xs" />
                <span>+92 (042) 6840-5000</span>
              </li>
              <li className="flex items-center gap-2.5 text-gray-400 text-sm">
                <FaEnvelope className="text-secondary-500 text-xs" />
                <span>info@medicare.com</span>
              </li>
              <li className="flex items-start gap-2.5 text-gray-400 text-sm">
                <FaClock className="mt-0.5 text-secondary-500 text-xs" />
                <span>Mon-Fri: 9AM-6PM<br />Sat: 10AM-4PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="py-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} MediCare. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <a key={item} href="#" className="text-gray-500 hover:text-secondary-400 transition-colors text-sm">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
