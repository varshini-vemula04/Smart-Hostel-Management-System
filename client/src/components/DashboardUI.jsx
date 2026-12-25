import React from 'react';
import { Link } from 'react-router-dom';

export const cn = (...classes) => classes.filter(Boolean).join(' ');

export const PageHeader = ({ eyebrow, title, description, actions }) => (
  <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 lg:p-8">
    <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow && <p className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-600">{eyebrow}</p>}
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 lg:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-500">{description}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-3">{actions}</div>}
    </div>
  </div>
);

export const SurfaceCard = ({ className = '', children }) => (
  <div className={cn('rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300', className)}>
    {children}
  </div>
);

export const PrimaryButtonLink = ({ to, children, className = '' }) => (
  <Link to={to} className={cn('inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-blue-700', className)}>
    {children}
  </Link>
);

export const Input = ({ className = '', ...props }) => (
  <input
    {...props}
    className={cn('block w-full rounded-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500', className)}
  />
);

export const Select = ({ className = '', children, ...props }) => (
  <select
    {...props}
    className={cn('block w-full rounded-full border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500', className)}
  >
    {children}
  </select>
);

export const Textarea = ({ className = '', ...props }) => (
  <textarea
    {...props}
    className={cn('block w-full rounded-[24px] border border-slate-300 bg-white px-4 py-3 text-sm text-slate-800 placeholder-slate-400 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500', className)}
  />
);

export const InfoBadge = ({ className = '', children }) => (
  <span className={cn('inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold', className)}>
    {children}
  </span>
);
