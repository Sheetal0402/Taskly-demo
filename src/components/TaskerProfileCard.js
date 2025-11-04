import React from 'react';
import Button from './Button';

const TaskerProfileCard = ({ 
  name, 
  title, 
  rating, 
  reviewCount, 
  hourlyRate, 
  skills, 
  avatar, 
  verified = false,
  completedTasks,
  location,
  onClick 
}) => {
  return (
    <div className="card p-6 hover:transform hover:-translate-y-1 transition-all duration-300 animate-fade-in">
      <div className="flex items-start space-x-4">
        <div className="flex-shrink-0">
          <div className="relative">
            <img
              className="h-16 w-16 rounded-full object-cover ring-2 ring-primary-100"
              src={avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=14b8a6&color=ffffff&size=64`}
              alt={name}
            />
            {verified && (
              <div className="absolute -bottom-1 -right-1 bg-primary-600 rounded-full p-1">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900 truncate">
              {name}
            </h3>
            {verified && (
              <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                Verified
              </span>
            )}
          </div>
          
          <p className="text-sm text-gray-600 mb-2">{title}</p>
          
          <div className="flex items-center mb-2">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="ml-2 text-sm text-gray-600">
                {rating} ({reviewCount} reviews)
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Hourly Rate:</span>
          <span className="font-semibold text-primary-600">${hourlyRate}/hr</span>
        </div>
        
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">Completed Tasks:</span>
          <span className="font-semibold">{completedTasks}</span>
        </div>
        
        <div className="flex items-center text-sm text-gray-500">
          <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
          </svg>
          {location}
        </div>
      </div>
      
      {skills && skills.length > 0 && (
        <div className="mt-4">
          <div className="flex flex-wrap gap-1">
            {skills.slice(0, 3).map((skill, index) => (
              <span
                key={index}
                className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800"
              >
                {skill}
              </span>
            ))}
            {skills.length > 3 && (
              <span className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-800">
                +{skills.length - 3} more
              </span>
            )}
          </div>
        </div>
      )}
      
      <div className="mt-6 flex space-x-3">
        <Button 
          variant="primary" 
          size="sm" 
          className="flex-1 hover:scale-105"
          onClick={onClick}
        >
          View Profile
        </Button>
        <Button 
          variant="secondary" 
          size="sm"
          className="hover:scale-105"
        >
          Message
        </Button>
      </div>
    </div>
  );
};

export default TaskerProfileCard;