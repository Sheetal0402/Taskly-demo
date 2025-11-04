import React from 'react';

const Footer = () => {
  const footerLinks = {
    'For Customers': [
      'Find a Tasker',
      'How it Works',
      'Customer Support',
      'Safety'
    ],
    'For Taskers': [
      'Become a Tasker',
      'Tasker Resources',
      'Tasker Support',
      'Safety'
    ],
    'Company': [
      'About Us',
      'Careers',
      'Press',
      'Blog'
    ],
    'Support': [
      'Help Center',
      'Contact Us',
      'Terms of Service',
      'Privacy Policy'
    ]
  };

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm0 4a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1V8zm8 0a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1V8z" clipRule="evenodd" />
                </svg>
              </div>
              <span className="text-xl font-bold text-white">Taskly</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Connect with trusted local taskers for everyday household tasks. 
              Safe, convenient, and reliable.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              <button className="text-gray-400 hover:text-primary-400 transition-colors duration-200" aria-label="Facebook">
                <span className="sr-only">Facebook</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M20 10c0-5.523-4.477-10-10-10S0 4.477 0 10c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V10h2.54V7.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V10h2.773l-.443 2.89h-2.33v6.988C16.343 19.128 20 14.991 20 10z" clipRule="evenodd" />
                </svg>
              </button>
              <button className="text-gray-400 hover:text-primary-400 transition-colors duration-200" aria-label="Twitter">
                <span className="sr-only">Twitter</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.29 18.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0020 3.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.073 4.073 0 01.8 7.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 010 16.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </button>
              <button className="text-gray-400 hover:text-primary-400 transition-colors duration-200" aria-label="Instagram">
                <span className="sr-only">Instagram</span>
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M13 10a3 3 0 11-6 0 3 3 0 016 0zm-1 0a2 2 0 11-4 0 2 2 0 014 0z" clipRule="evenodd" />
                  <path fillRule="evenodd" d="M5.8 2h8.4C16.36 2 18 3.64 18 5.8v8.4c0 2.16-1.64 3.8-3.8 3.8H5.8C3.64 18 2 16.36 2 14.2V5.8C2 3.64 3.64 2 5.8 2zm0 1.5c-1.24 0-2.3 1.06-2.3 2.3v8.4c0 1.24 1.06 2.3 2.3 2.3h8.4c1.24 0 2.3-1.06 2.3-2.3V5.8c0-1.24-1.06-2.3-2.3-2.3H5.8z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <button
                      className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
                      onClick={() => console.log(`Navigate to ${link}`)}
                    >
                      {link}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2025 Taskly, Inc. All rights reserved.
          </p>
          <div className="mt-4 sm:mt-0 flex space-x-6">
            <button 
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
              onClick={() => console.log('Navigate to Privacy Policy')}
            >
              Privacy Policy
            </button>
            <button 
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
              onClick={() => console.log('Navigate to Terms of Service')}
            >
              Terms of Service
            </button>
            <button 
              className="text-sm text-gray-400 hover:text-white transition-colors duration-200"
              onClick={() => console.log('Navigate to Cookie Policy')}
            >
              Cookie Policy
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;