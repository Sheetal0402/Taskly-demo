import React from 'react';
import Button from '../components/Button';
import Input from '../components/Input';
import TaskCard from '../components/TaskCard';
import TaskerProfileCard from '../components/TaskerProfileCard';

const HomePage = ({ onNavigate }) => {
  // Sample data
  const featuredTasks = [
    {
      id: 1,
      title: "House Cleaning - 3 Bedroom Apartment",
      description: "Looking for a thorough cleaning of my 3-bedroom apartment. Need someone reliable who brings their own supplies.",
      category: "Cleaning",
      price: "120",
      location: "Downtown Seattle",
      date: "Nov 8, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Furniture Assembly - IKEA Wardrobe",
      description: "Need help assembling a large IKEA wardrobe. All tools provided, just need someone experienced.",
      category: "Handyman",
      price: "80",
      location: "Capitol Hill",
      date: "Nov 6, 2025",
      urgent: true,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Moving Help - Studio Apartment",
      description: "Moving from a studio apartment to a new place. Need help with packing and loading a moving truck.",
      category: "Moving",
      price: "150",
      location: "Ballard",
      date: "Nov 10, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop"
    }
  ];

  const featuredTaskers = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Professional Cleaner & Organizer",
      rating: 4.9,
      reviewCount: 127,
      hourlyRate: 35,
      skills: ["Deep Cleaning", "Organization", "Eco-Friendly"],
      verified: true,
      completedTasks: 156,
      location: "Seattle, WA"
    },
    {
      id: 2,
      name: "Mike Rodriguez",
      title: "Handyman & Furniture Assembly",
      rating: 4.8,
      reviewCount: 93,
      hourlyRate: 45,
      skills: ["Assembly", "Repairs", "Installation"],
      verified: true,
      completedTasks: 201,
      location: "Seattle, WA"
    },
    {
      id: 3,
      name: "Emily Chen",
      title: "Moving & Delivery Specialist",
      rating: 5.0,
      reviewCount: 67,
      hourlyRate: 40,
      skills: ["Moving", "Packing", "Heavy Lifting"],
      verified: true,
      completedTasks: 89,
      location: "Seattle, WA"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Get things done with 
                <span className="text-primary-600"> trusted local taskers</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                From cleaning and handyman work to moving and delivery, 
                connect with verified professionals in your area who can help with any task.
              </p>
              
              {/* Search Form */}
              <div className="bg-white rounded-xl shadow-soft p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">What do you need help with?</h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <Input
                    placeholder="What task do you need?"
                    className="md:col-span-2"
                  />
                  <Button variant="primary" size="lg" className="w-full" onClick={() => onNavigate('find-taskers')}>
                    Find Taskers
                  </Button>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="primary" size="xl" className="sm:w-auto" onClick={() => onNavigate('find-tasks')}>
                  Post a Task
                </Button>
                <Button variant="secondary" size="xl" className="sm:w-auto" onClick={() => onNavigate('find-taskers')}>
                  Become a Tasker
                </Button>
              </div>
            </div>
            
            <div className="relative animate-slide-up">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="bg-white rounded-lg p-4 shadow-soft transform rotate-2 hover:rotate-0 transition-transform duration-300">
                    <div className="h-3 bg-primary-200 rounded mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded mb-1"></div>
                    <div className="h-2 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-soft transform -rotate-1 hover:rotate-0 transition-transform duration-300">
                    <div className="h-3 bg-accent-blue rounded mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded mb-1"></div>
                    <div className="h-2 bg-gray-200 rounded w-2/3"></div>
                  </div>
                </div>
                <div className="space-y-4 mt-8">
                  <div className="bg-white rounded-lg p-4 shadow-soft transform rotate-1 hover:rotate-0 transition-transform duration-300">
                    <div className="h-3 bg-accent-green rounded mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded mb-1"></div>
                    <div className="h-2 bg-gray-200 rounded w-4/5"></div>
                  </div>
                  <div className="bg-white rounded-lg p-4 shadow-soft transform -rotate-2 hover:rotate-0 transition-transform duration-300">
                    <div className="h-3 bg-accent-purple rounded mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded mb-1"></div>
                    <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tasks Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Tasks
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Browse tasks posted by customers in your area and start earning today
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTasks.map((task) => (
              <TaskCard
                key={task.id}
                {...task}
                onClick={() => console.log('View task', task.id)}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="secondary" size="lg" onClick={() => onNavigate('find-tasks')}>
              View All Tasks
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Taskers Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Top-Rated Taskers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connect with verified professionals who deliver exceptional results
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredTaskers.map((tasker) => (
              <TaskerProfileCard
                key={tasker.id}
                {...tasker}
                onClick={() => console.log('View tasker', tasker.id)}
              />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Button variant="secondary" size="lg" onClick={() => onNavigate('find-taskers')}>
              Browse All Taskers
            </Button>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Popular Categories
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find help with any task around your home or office
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { name: "Cleaning", icon: "🧽", count: "2,341 tasks", category: "cleaning" },
              { name: "Handyman", icon: "🔨", count: "1,876 tasks", category: "handyman" },
              { name: "Moving", icon: "📦", count: "1,234 tasks", category: "moving" },
              { name: "Delivery", icon: "🚚", count: "987 tasks", category: "delivery" },
              { name: "Assembly", icon: "🪑", count: "756 tasks", category: "assembly" },
              { name: "Gardening", icon: "🌱", count: "543 tasks", category: "gardening" }
            ].map((category) => (
              <div
                key={category.name}
                className="card p-6 text-center hover:transform hover:-translate-y-2 transition-all duration-300 cursor-pointer group"
                onClick={() => onNavigate('find-tasks', { category: category.category })}
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  {category.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.count}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to get started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join thousands of customers and taskers who trust Taskly for their everyday needs
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" className="bg-white text-primary-600 hover:bg-gray-50" onClick={() => onNavigate('find-tasks')}>
              Post Your First Task
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="border-white text-white hover:bg-white hover:text-primary-600"
              onClick={() => onNavigate('find-taskers')}
            >
              Become a Tasker
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;