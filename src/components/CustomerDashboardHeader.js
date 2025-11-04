import React from 'react';

const CustomerDashboardHeader = ({ 
  userName = "John Doe", 
  activeTasksCount = 3, 
  completedTasksCount = 12,
  avatar 
}) => {
  return (
    <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-xl p-6 text-white animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <img
            className="h-16 w-16 rounded-full object-cover border-2 border-white/20"
            src={avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=ffffff&color=14b8a6&size=64`}
            alt={userName}
          />
          <div>
            <h1 className="text-2xl font-bold">Welcome back, {userName}!</h1>
            <p className="text-primary-100">Manage your tasks and find help</p>
          </div>
        </div>
        
        <div className="hidden md:flex space-x-6">
          <div className="text-center">
            <div className="text-3xl font-bold">{activeTasksCount}</div>
            <div className="text-sm text-primary-100">Active Tasks</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold">{completedTasksCount}</div>
            <div className="text-sm text-primary-100">Completed</div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 md:hidden flex justify-center space-x-8">
        <div className="text-center">
          <div className="text-xl font-bold">{activeTasksCount}</div>
          <div className="text-xs text-primary-100">Active Tasks</div>
        </div>
        <div className="text-center">
          <div className="text-xl font-bold">{completedTasksCount}</div>
          <div className="text-xs text-primary-100">Completed</div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboardHeader;