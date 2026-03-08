import React, { ReactNode } from 'react';

// Wireframe Button
export const WireButton: React.FC<{
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
  disabled?: boolean;
  fullWidth?: boolean;
}> = ({ children, variant = 'primary', size = 'md', onClick, disabled, fullWidth }) => {
  const baseClasses = 'border-2 border-black font-medium transition-colors';
  const variantClasses = {
    primary: 'bg-black text-white hover:bg-gray-800',
    secondary: 'bg-white text-black hover:bg-gray-100',
    ghost: 'bg-transparent text-black border-gray-300 hover:bg-gray-50',
    danger: 'bg-white text-black border-red-600 hover:bg-red-50',
  };
  const sizeClasses = {
    sm: 'px-3 py-1 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };
  
  return (
    <button
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${fullWidth ? 'w-full' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

// Wireframe Input
export const WireInput: React.FC<{
  label?: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: string;
  required?: boolean;
}> = ({ label, type = 'text', placeholder, value, onChange, error, required }) => {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-sm font-medium">
          {label} {required && <span className="text-red-600">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className={`border-2 px-3 py-2 bg-white ${error ? 'border-red-600' : 'border-black'}`}
      />
      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
};

// Wireframe Textarea
export const WireTextarea: React.FC<{
  label?: string;
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  rows?: number;
}> = ({ label, placeholder, value, onChange, rows = 4 }) => {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium">{label}</label>}
      <textarea
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        rows={rows}
        className="border-2 border-black px-3 py-2 bg-white"
      />
    </div>
  );
};

// Wireframe Select
export const WireSelect: React.FC<{
  label?: string;
  options: { value: string; label: string }[];
  value?: string;
  onChange?: (value: string) => void;
}> = ({ label, options, value, onChange }) => {
  return (
    <div className="flex flex-col gap-1">
      {label && <label className="text-sm font-medium">{label}</label>}
      <select
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="border-2 border-black px-3 py-2 bg-white"
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );
};

// Wireframe Card
export const WireCard: React.FC<{
  children: ReactNode;
  title?: string;
  className?: string;
  onClick?: () => void;
}> = ({ children, title, className, onClick }) => {
  return (
    <div
      className={`border-2 border-black bg-white p-4 ${onClick ? 'cursor-pointer hover:bg-gray-50' : ''} ${className || ''}`}
      onClick={onClick}
    >
      {title && <h3 className="font-bold mb-3 pb-2 border-b-2 border-black">{title}</h3>}
      {children}
    </div>
  );
};

// Wireframe Badge
export const WireBadge: React.FC<{
  children: ReactNode;
  variant?: 'default' | 'outline' | 'role';
}> = ({ children, variant = 'default' }) => {
  const variantClasses = {
    default: 'bg-black text-white',
    outline: 'bg-white text-black border border-black',
    role: 'bg-gray-200 text-black border border-gray-400',
  };
  
  return (
    <span className={`inline-block px-2 py-1 text-xs font-medium ${variantClasses[variant]}`}>
      {children}
    </span>
  );
};

// Wireframe Checkbox
export const WireCheckbox: React.FC<{
  label: string;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
}> = ({ label, checked, onChange }) => {
  return (
    <label className="flex items-center gap-2 cursor-pointer">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="w-4 h-4 border-2 border-black"
      />
      <span className="text-sm">{label}</span>
    </label>
  );
};

// Wireframe Modal
export const WireModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white border-4 border-black max-w-md w-full max-h-[90vh] overflow-auto">
        <div className="border-b-2 border-black p-4 flex justify-between items-center">
          <h2 className="font-bold">{title}</h2>
          <button onClick={onClose} className="text-2xl font-bold hover:bg-gray-100 w-8 h-8">&times;</button>
        </div>
        <div className="p-4">
          {children}
        </div>
      </div>
    </div>
  );
};

// Wireframe Empty State
export const WireEmptyState: React.FC<{
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}> = ({ icon, title, description, action }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      {icon && <div className="mb-4">{icon}</div>}
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      {description && <p className="text-gray-600 mb-4">{description}</p>}
      {action && <div>{action}</div>}
    </div>
  );
};

// Wireframe Loading State
export const WireLoading: React.FC<{ text?: string }> = ({ text = 'Loading...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin mb-4"></div>
      <p className="text-gray-600">{text}</p>
    </div>
  );
};

// Wireframe Error State
export const WireError: React.FC<{
  title?: string;
  message: string;
  onRetry?: () => void;
}> = ({ title = 'Error', message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-16 h-16 border-4 border-red-600 rounded-full flex items-center justify-center mb-4">
        <span className="text-3xl text-red-600">!</span>
      </div>
      <h3 className="font-bold text-lg mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{message}</p>
      {onRetry && <WireButton onClick={onRetry}>Retry</WireButton>}
    </div>
  );
};

// Wireframe Skeleton
export const WireSkeleton: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`bg-gray-200 animate-pulse ${className || 'h-4 w-full'}`}></div>
  );
};

// Wireframe Chart Placeholder
export const WireChartPlaceholder: React.FC<{
  type?: 'bar' | 'line' | 'pie';
  height?: string;
}> = ({ type = 'bar', height = 'h-48' }) => {
  return (
    <div className={`border-2 border-black ${height} bg-white p-4 flex items-end justify-around gap-2`}>
      {type === 'bar' && (
        <>
          <div className="w-full bg-gray-200 h-[60%]"></div>
          <div className="w-full bg-gray-200 h-[80%]"></div>
          <div className="w-full bg-gray-200 h-[40%]"></div>
          <div className="w-full bg-gray-200 h-[90%]"></div>
          <div className="w-full bg-gray-200 h-[50%]"></div>
        </>
      )}
      {type === 'line' && (
        <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <polyline
            points="0,80 20,60 40,70 60,40 80,50 100,30"
            fill="none"
            stroke="black"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}
      {type === 'pie' && (
        <div className="w-full h-full flex items-center justify-center">
          <div className="w-32 h-32 border-4 border-black rounded-full relative">
            <div className="absolute inset-0 border-r-8 border-gray-300 rounded-full"></div>
          </div>
        </div>
      )}
    </div>
  );
};

// Wireframe Table
export const WireTable: React.FC<{
  headers: string[];
  rows: string[][];
}> = ({ headers, rows }) => {
  return (
    <div className="border-2 border-black overflow-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-black bg-gray-100">
            {headers.map((h, i) => (
              <th key={i} className="px-4 py-2 text-left font-bold border-r border-black last:border-r-0">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-b border-gray-300 last:border-b-0 hover:bg-gray-50">
              {row.map((cell, j) => (
                <td key={j} className="px-4 py-2 border-r border-gray-300 last:border-r-0">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// Wireframe Tabs
export const WireTabs: React.FC<{
  tabs: { label: string; content: ReactNode }[];
  activeIndex?: number;
  onChange?: (index: number) => void;
}> = ({ tabs, activeIndex = 0, onChange }) => {
  const [active, setActive] = React.useState(activeIndex);
  
  const handleChange = (index: number) => {
    setActive(index);
    onChange?.(index);
  };
  
  return (
    <div>
      <div className="flex border-b-2 border-black">
        {tabs.map((tab, i) => (
          <button
            key={i}
            onClick={() => handleChange(i)}
            className={`px-4 py-2 font-medium border-r-2 border-black last:border-r-0 ${
              i === active ? 'bg-black text-white' : 'bg-white text-black hover:bg-gray-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="pt-4">
        {tabs[active].content}
      </div>
    </div>
  );
};

// Wireframe List Item
export const WireListItem: React.FC<{
  title: string;
  subtitle?: string;
  badge?: ReactNode;
  onClick?: () => void;
  rightElement?: ReactNode;
}> = ({ title, subtitle, badge, onClick, rightElement }) => {
  return (
    <div
      onClick={onClick}
      className={`border-b-2 border-gray-300 p-4 last:border-b-0 ${onClick ? 'cursor-pointer hover:bg-gray-50' : ''}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-bold">{title}</h4>
            {badge}
          </div>
          {subtitle && <p className="text-sm text-gray-600">{subtitle}</p>}
        </div>
        {rightElement}
      </div>
    </div>
  );
};
