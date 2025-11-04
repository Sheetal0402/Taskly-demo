import React from 'react';
import CustomerDashboardHeader from '../components/CustomerDashboardHeader';
import Button from '../components/Button';

const CustomerDashboardPage = () => {
  const activeTasks = [
    {
      id: 1,
      title: "House Cleaning - Weekly Service",
      description: "Regular weekly cleaning of 3-bedroom apartment",
      category: "Cleaning",
      price: "120",
      location: "Downtown Seattle",
      date: "Nov 8, 2025",
      urgent: false,
      status: "In Progress"
    },
    {
      id: 2,
      title: "Furniture Assembly - Office Desk",
      description: "Assembly of standing desk for home office",
      category: "Assembly",
      price: "80",
      location: "Capitol Hill",
      date: "Nov 6, 2025",
      urgent: false,
      status: "Scheduled"
    }
  ];

  const recentActivity = [
    {
      id: 1,
      type: "task_completed",
      title: "Kitchen Faucet Installation",
      tasker: "Mike Rodriguez",
      date: "Nov 2, 2025",
      amount: "$120"
    },
    {
      id: 2,
      type: "task_posted",
      title: "Garden Cleanup",
      date: "Nov 1, 2025",
      amount: "$100"
    },
    {
      id: 3,
      type: "review_left",
      title: "Moving Help",
      tasker: "Emily Chen",
      date: "Oct 28, 2025",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard Header */}
        <CustomerDashboardHeader
          userName="John Doe"
          activeTasksCount={3}
          completedTasksCount={12}
        />

        <div className="grid lg:grid-cols-3 gap-8 mt-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Button variant="primary" size="lg" className="w-full">
                  Post New Task
                </Button>
                <Button variant="secondary" size="lg" className="w-full">
                  Find Taskers
                </Button>
              </div>
            </div>

            {/* Active Tasks */}
            <div className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-semibold text-gray-900">Active Tasks</h2>
                <Button variant="ghost" size="sm">View All</Button>
              </div>
              
              {activeTasks.length > 0 ? (
                <div className="space-y-4">
                  {activeTasks.map((task) => (
                    <div key={task.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900 mb-1">{task.title}</h3>
                          <p className="text-sm text-gray-600 mb-2">{task.description}</p>
                          <div className="flex items-center text-sm text-gray-500">
                            <span className="mr-4">{task.location}</span>
                            <span>{task.date}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-semibold text-primary-600 mb-1">${task.price}</div>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            task.status === 'In Progress' 
                              ? 'bg-yellow-100 text-yellow-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {task.status}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No active tasks</h3>
                  <p className="text-gray-600 mb-4">Post your first task to get started</p>
                  <Button variant="primary">Post a Task</Button>
                </div>
              )}
            </div>

            {/* Recent Activity */}
            <div className="card p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === 'task_completed' ? 'bg-green-100 text-green-600' :
                      activity.type === 'task_posted' ? 'bg-blue-100 text-blue-600' :
                      'bg-yellow-100 text-yellow-600'
                    }`}>
                      {activity.type === 'task_completed' && (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                      {activity.type === 'task_posted' && (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
                        </svg>
                      )}
                      {activity.type === 'review_left' && (
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900">
                        {activity.type === 'task_completed' && `Completed: ${activity.title}`}
                        {activity.type === 'task_posted' && `Posted: ${activity.title}`}
                        {activity.type === 'review_left' && `Left review for: ${activity.title}`}
                      </p>
                      <p className="text-sm text-gray-500">
                        {activity.tasker && `by ${activity.tasker} • `}
                        {activity.date}
                        {activity.amount && ` • ${activity.amount}`}
                        {activity.rating && ` • ${activity.rating} stars`}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Stats Card */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Stats</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-600">Tasks Posted</span>
                  <span className="font-semibold">15</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tasks Completed</span>
                  <span className="font-semibold">12</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Money Saved</span>
                  <span className="font-semibold text-green-600">$1,840</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Average Rating</span>
                  <span className="font-semibold">4.8 ⭐</span>
                </div>
              </div>
            </div>

            {/* Favorite Taskers */}
            <div className="card p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Favorite Taskers</h3>
              <div className="space-y-3">
                {[
                  { name: "Sarah Johnson", specialty: "Cleaning", rating: 4.9 },
                  { name: "Mike Rodriguez", specialty: "Handyman", rating: 4.8 },
                  { name: "Emily Chen", specialty: "Moving", rating: 5.0 }
                ].map((tasker, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <img
                      className="h-8 w-8 rounded-full"
                      src={`https://ui-avatars.com/api/?name=${encodeURIComponent(tasker.name)}&background=14b8a6&color=ffffff&size=32`}
                      alt={tasker.name}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{tasker.name}</p>
                      <p className="text-xs text-gray-500">{tasker.specialty}</p>
                    </div>
                    <div className="text-xs text-gray-500">{tasker.rating}⭐</div>
                  </div>
                ))}
              </div>
              <Button variant="ghost" size="sm" className="w-full mt-4">
                View All
              </Button>
            </div>

            {/* Tips */}
            <div className="card p-6 bg-primary-50 border-primary-200">
              <h3 className="text-lg font-semibold text-primary-900 mb-2">💡 Pro Tip</h3>
              <p className="text-sm text-primary-800">
                Include photos and detailed descriptions in your task posts to attract more qualified Taskers!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboardPage;