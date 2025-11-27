import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface border-t border-gray-800 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
        <div className="text-gray-400 text-sm mb-4 md:mb-0">
          © {new Date().getFullYear()} <span className="text-white font-medium">Jerry T. Gecto</span>. All rights reserved.
        </div>
        <div className="flex space-x-6 text-sm text-gray-500">
          <span className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
          <span className="hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;