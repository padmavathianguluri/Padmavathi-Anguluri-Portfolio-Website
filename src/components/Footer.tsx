import React from 'react';
import { Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="mb-4 md:mb-0">
            <p className="text-slate-300 flex items-center">
              Made with <Heart size={16} className="text-red-500 mx-2 fill-current" /> by Padmavathi Anguluri
            </p>
          </div>
          
          <div className="text-slate-300 text-sm">
            © {new Date().getFullYear()} Padmavathi Anguluri. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;