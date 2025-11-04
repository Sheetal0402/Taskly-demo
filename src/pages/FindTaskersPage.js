import React, { useState } from 'react';
import TaskerProfileCard from '../components/TaskerProfileCard';
import Input from '../components/Input';
import Button from '../components/Button';

const FindTaskersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSkill, setSelectedSkill] = useState('all');
  const [sortBy, setSortBy] = useState('rating');
  const [displayCount, setDisplayCount] = useState(6); // Show 6 taskers initially
  const [isLoading, setIsLoading] = useState(false);

  const skills = [
    { id: 'all', name: 'All Skills' },
    { id: 'cleaning', name: 'Cleaning' },
    { id: 'handyman', name: 'Handyman' },
    { id: 'moving', name: 'Moving' },
    { id: 'assembly', name: 'Assembly' },
    { id: 'delivery', name: 'Delivery' },
    { id: 'gardening', name: 'Gardening' }
  ];

  const taskers = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Professional Cleaner & Organizer",
      rating: 4.9,
      reviewCount: 127,
      hourlyRate: 35,
      skills: ["Deep Cleaning", "Organization", "Eco-Friendly", "Pet-Safe"],
      verified: true,
      completedTasks: 156,
      location: "Queen Anne, Seattle",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 2,
      name: "Mike Rodriguez",
      title: "Handyman & Furniture Assembly Expert",
      rating: 4.8,
      reviewCount: 93,
      hourlyRate: 45,
      skills: ["Assembly", "Repairs", "Installation", "Plumbing"],
      verified: true,
      completedTasks: 201,
      location: "Fremont, Seattle",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 3,
      name: "Emily Chen",
      title: "Moving & Delivery Specialist",
      rating: 5.0,
      reviewCount: 67,
      hourlyRate: 40,
      skills: ["Moving", "Packing", "Heavy Lifting", "Organization"],
      verified: true,
      completedTasks: 89,
      location: "Capitol Hill, Seattle",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 4,
      name: "David Thompson",
      title: "Home Maintenance & Repair",
      rating: 4.7,
      reviewCount: 156,
      hourlyRate: 50,
      skills: ["Electrical", "Plumbing", "Carpentry", "Painting"],
      verified: true,
      completedTasks: 234,
      location: "Ballard, Seattle",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 5,
      name: "Lisa Park",
      title: "Personal Shopper & Delivery",
      rating: 4.9,
      reviewCount: 84,
      hourlyRate: 25,
      skills: ["Shopping", "Delivery", "Errands", "Organization"],
      verified: true,
      completedTasks: 112,
      location: "Downtown Seattle",
      avatar: "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 6,
      name: "James Wilson",
      title: "Landscaping & Garden Maintenance",
      rating: 4.6,
      reviewCount: 72,
      hourlyRate: 38,
      skills: ["Landscaping", "Pruning", "Lawn Care", "Garden Design"],
      verified: false,
      completedTasks: 95,
      location: "Wallingford, Seattle",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 7,
      name: "Maria Garcia",
      title: "Home Organizer & Decorator",
      rating: 4.8,
      reviewCount: 101,
      hourlyRate: 42,
      skills: ["Organization", "Interior Design", "Decluttering", "Staging"],
      verified: true,
      completedTasks: 178,
      location: "Bellevue, WA",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&h=150&fit=crop&crop=face"
    },
    {
      id: 8,
      name: "Robert Kim",
      title: "Tech Setup & Assembly",
      rating: 4.9,
      reviewCount: 58,
      hourlyRate: 55,
      skills: ["Tech Setup", "Assembly", "Installation", "Troubleshooting"],
      verified: true,
      completedTasks: 67,
      location: "Redmond, WA",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
    }
  ];

  const filteredTaskers = taskers.filter(tasker => {
    const matchesSearch = tasker.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tasker.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tasker.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesSkill = selectedSkill === 'all' || 
                        tasker.skills.some(skill => skill.toLowerCase().includes(selectedSkill));
    return matchesSearch && matchesSkill;
  });

  const sortedTaskers = [...filteredTaskers].sort((a, b) => {
    switch (sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'price-low':
        return a.hourlyRate - b.hourlyRate;
      case 'price-high':
        return b.hourlyRate - a.hourlyRate;
      case 'experience':
        return b.completedTasks - a.completedTasks;
      default:
        return 0;
    }
  });

  // Get taskers to display (with pagination)
  const taskersToDisplay = sortedTaskers.slice(0, displayCount);
  const hasMoreTaskers = sortedTaskers.length > displayCount;

  // Load more function
  const handleLoadMore = () => {
    setIsLoading(true);
    // Simulate API call delay
    setTimeout(() => {
      setDisplayCount(prev => prev + 6);
      setIsLoading(false);
    }, 800);
  };

  // Reset pagination when filters change
  React.useEffect(() => {
    setDisplayCount(6);
  }, [searchTerm, selectedSkill, sortBy]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Find Trusted Taskers
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Connect with verified professionals who can help with your tasks
            </p>
          </div>

          {/* Search and Filters */}
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="md:col-span-2">
                <Input
                  placeholder="Search by name, skills, or specialty..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <select
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  className="input"
                >
                  {skills.map(skill => (
                    <option key={skill.id} value={skill.id}>
                      {skill.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="input"
                >
                  <option value="rating">Highest Rated</option>
                  <option value="price-low">Lowest Price</option>
                  <option value="price-high">Highest Price</option>
                  <option value="experience">Most Experienced</option>
                </select>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedSkill === 'all' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setSelectedSkill('all')}
              >
                All
              </Button>
              {skills.slice(1).map(skill => (
                <Button
                  key={skill.id}
                  variant={selectedSkill === skill.id ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setSelectedSkill(skill.id)}
                >
                  {skill.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Taskers Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {sortedTaskers.length} {sortedTaskers.length === 1 ? 'Tasker' : 'Taskers'} Available
            {taskersToDisplay.length < sortedTaskers.length && (
              <span className="text-sm font-normal text-gray-600 ml-2">
                (Showing {taskersToDisplay.length} of {sortedTaskers.length})
              </span>
            )}
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-sm border-gray-300 rounded-lg focus:ring-primary-500 focus:border-primary-500"
            >
              <option value="rating">Highest Rated</option>
              <option value="price-low">Lowest Price</option>
              <option value="price-high">Highest Price</option>
              <option value="experience">Most Experienced</option>
            </select>
          </div>
        </div>

        {/* Filters Summary */}
        <div className="bg-white rounded-lg p-4 mb-8 shadow-soft">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-sm font-medium text-gray-700">Filters:</span>
            {selectedSkill !== 'all' && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                {skills.find(s => s.id === selectedSkill)?.name}
                <button
                  onClick={() => setSelectedSkill('all')}
                  className="ml-2 hover:text-primary-600"
                >
                  ×
                </button>
              </span>
            )}
            {searchTerm && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                Search: "{searchTerm}"
                <button
                  onClick={() => setSearchTerm('')}
                  className="ml-2 hover:text-gray-600"
                >
                  ×
                </button>
              </span>
            )}
          </div>
        </div>

        {taskersToDisplay.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {taskersToDisplay.map((tasker) => (
              <TaskerProfileCard
                key={tasker.id}
                {...tasker}
                onClick={() => console.log('View tasker profile', tasker.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No taskers found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters to find more taskers.
            </p>
            <Button variant="primary" onClick={() => {
              setSearchTerm('');
              setSelectedSkill('all');
              setDisplayCount(6);
            }}>
              Clear Filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {hasMoreTaskers && (
          <div className="text-center mt-12">
            <Button 
              variant="secondary" 
              size="lg"
              onClick={handleLoadMore}
              disabled={isLoading}
              className="min-w-[200px]"
            >
              {isLoading ? (
                <div className="flex items-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Loading...
                </div>
              ) : (
                `Load More Taskers (${sortedTaskers.length - taskersToDisplay.length} remaining)`
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FindTaskersPage;