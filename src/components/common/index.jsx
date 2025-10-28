import React from 'react';

// 通用卡片容器
export const Card = ({ children, className = '' }) => (
  <div className={`bg-gradient-to-br from-gray-800 to-gray-900 p-1 rounded-2xl shadow-xl ${className}`}>
    <div className="bg-gray-900 p-8 rounded-2xl">
      {children}
    </div>
  </div>
);

// 渐变标题
export const GradientTitle = ({ children, className = '' }) => (
  <h2 className={`text-3xl font-bold bg-gradient-to-r from-teal-400 to-teal-200 text-transparent bg-clip-text ${className}`}>
    {children}
  </h2>
);

// 主按钮
export const PrimaryButton = ({ children, onClick, className = '', disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`bg-gradient-to-r from-teal-500 to-teal-600 text-white px-6 py-3 rounded-lg transition duration-300 hover:shadow-lg hover:shadow-teal-500/20 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </button>
);

// 次要按钮
export const SecondaryButton = ({ children, onClick, className = '', disabled = false }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`bg-gray-700 text-white px-6 py-3 rounded-lg transition duration-300 hover:bg-gray-600 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
  >
    {children}
  </button>
);

// 输入框容器
export const InputGroup = ({ label, icon, children }) => (
  <div>
    <label className="block text-gray-300 mb-2 font-medium">{label}</label>
    <div className="relative">
      {icon && (
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
          {icon}
        </span>
      )}
      {React.cloneElement(children, { icon })}
    </div>
  </div>
);

// 输入框
export const Input = ({ type = 'text', placeholder, icon, ...props }) => (
  <input
    type={type}
    placeholder={placeholder}
    className={`w-full bg-gray-800 text-white ${icon ? 'pl-11' : 'pl-4'} pr-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-400 transition duration-200`}
    {...props}
  />
);

// 图标
export const Icons = {
  Email: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
    </svg>
  ),
  Lock: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  ),
  User: () => (
    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Facebook: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M18.77 7.467H18.25V5.99c0-.434.001-.798.427-.798h1.47v-2.5c-1.046-.145-1.39-.218-2.47-.218-2.313 0-3.555 1.115-3.555 3.555v1.478H7.23v2.825h2.446V24h3.01v-9.01h2.027l.308-2.825H12.7V8.99c.001-.726.01-1.327.5-1.327h1.535v2.295c0 .176 0 .4-.015.56 0 .164.094.336.254.336h1.507v2.825h-1.507c-1.492 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.323-.593 1.323-1.325V1.325C24 .593 23.406 0 22.675 0z"/>
    </svg>
  ),
  Google: () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M12.545 23.812c3.227 0 5.947-1.074 8.12-2.864L18.3 19.08c-1.19.66-2.702 1.052-4.412 1.052-3.995 0-7.24-2.56-8.4-6H2.255l-.002-.248 2.437-1.482c.877 2.225 2.992 3.782 5.46 3.782 1.71 0 3.222-.392 4.412-1.052-1.19-2.225-1.865-5.023-1.865-7.92 0-1.68.392-3.28 1.052-4.7H6.135L3.698 3.78h3.222c1.215 2.996 3.995 5.023 7.152 5.023 3.157 0 5.947-2.027 7.152-5.023h3.222l-2.437-1.482-.002.248h-3.222c-1.19 1.878-1.865 4.19-1.865 6.657 0 2.898.675 5.695 1.865 7.92z"/>
    </svg>
  )
}; 