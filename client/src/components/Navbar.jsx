import React from 'react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  return (
    <nav className="mb-4 border-b border-slate-200 pb-5 pt-2">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">Workspace</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:justify-end">
          <ThemeToggle compact />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
