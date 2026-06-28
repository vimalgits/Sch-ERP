import React from 'react';

export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-slate-200 mt-auto py-4 px-8 flex flex-col md:flex-row items-center justify-between text-sm text-slate-500 shrink-0">
      <div className="mb-2 md:mb-0">
        &copy; {new Date().getFullYear()} MPS Ajmer. All rights reserved.
      </div>
      <div className="flex gap-4">
        <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
        <a href="#" className="hover:text-blue-600 transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-blue-600 transition-colors">Terms of Service</a>
      </div>
    </footer>
  );
}
