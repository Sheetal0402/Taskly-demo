import React, { useState } from 'react';
import TaskCard from '../components/TaskCard';
import Input from '../components/Input';
import Button from '../components/Button';

const FindTasksPage = ({ initialCategory = null }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || 'all');
  const [sortBy, setSortBy] = useState('newest');
  const [displayCount, setDisplayCount] = useState(6); // Show 6 tasks initially
  const [isLoading, setIsLoading] = useState(false);

  const categories = [
    { id: 'all', name: 'All Categories' },
    { id: 'cleaning', name: 'Cleaning' },
    { id: 'handyman', name: 'Handyman' },
    { id: 'moving', name: 'Moving' },
    { id: 'delivery', name: 'Delivery' },
    { id: 'assembly', name: 'Assembly' },
    { id: 'gardening', name: 'Gardening' }
  ];

  const tasks = [
    {
      id: 1,
      title: "Deep House Cleaning - 4 Bedroom Home",
      description: "Looking for a thorough deep cleaning of my 4-bedroom house. Kitchen, bathrooms, living areas, and bedrooms. Pet-friendly products preferred.",
      category: "Cleaning",
      price: "200",
      location: "Queen Anne, Seattle",
      date: "Nov 8, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop"
    },
    {
      id: 2,
      title: "Kitchen Faucet Installation",
      description: "Need help installing a new kitchen faucet. Faucet already purchased, just need someone with plumbing experience.",
      category: "Handyman",
      price: "120",
      location: "Fremont, Seattle",
      date: "Nov 6, 2025",
      urgent: true,
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop"
    },
    {
      id: 3,
      title: "Office Moving - 2 Rooms",
      description: "Moving a small office from downtown to Bellevue. Need help with packing files, moving equipment, and setting up at new location.",
      category: "Moving",
      price: "300",
      location: "Downtown Seattle",
      date: "Nov 10, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop"
    },
    {
      id: 4,
      title: "IKEA Furniture Assembly - Multiple Items",
      description: "Just bought several IKEA items: a bed frame, dresser, bookshelf, and desk. Need someone experienced with assembly.",
      category: "Assembly",
      price: "150",
      location: "Capitol Hill, Seattle",
      date: "Nov 7, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop"
    },
    {
      id: 5,
      title: "Grocery Shopping & Delivery",
      description: "Need someone to do grocery shopping at Whole Foods and deliver to my apartment. Will provide detailed list and payment.",
      category: "Delivery",
      price: "45",
      location: "Ballard, Seattle",
      date: "Nov 5, 2025",
      urgent: true,
      image: "https://images.unsplash.com/photo-1542838132-92c53300491e?w=400&h=300&fit=crop"
    },
    {
      id: 6,
      title: "Garden Cleanup & Maintenance",
      description: "Fall garden cleanup needed. Raking leaves, pruning bushes, and general yard maintenance for medium-sized backyard.",
      category: "Gardening",
      price: "100",
      location: "Wallingford, Seattle",
      date: "Nov 9, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop"
    },
    {
      id: 7,
      title: "Bathroom Tile Repair",
      description: "Several tiles in my bathroom need to be replaced. Looking for someone with tile installation experience.",
      category: "Handyman",
      price: "180",
      location: "Bellevue, WA",
      date: "Nov 12, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop"
    },
    {
      id: 8,
      title: "Dog Walking - Daily Service",
      description: "Need someone to walk my golden retriever twice daily while I'm at work. Dog is friendly and well-trained.",
      category: "Delivery",
      price: "30",
      location: "Capitol Hill, Seattle",
      date: "Nov 5, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400&h=300&fit=crop"
    },
    {
      id: 9,
      title: "House Painting - Living Room",
      description: "Looking for someone to paint my living room. Paint and supplies provided. Just need labor and expertise.",
      category: "Handyman",
      price: "250",
      location: "Redmond, WA",
      date: "Nov 15, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1562259949-e8e7689d7828?w=400&h=300&fit=crop"
    },
    {
      id: 10,
      title: "Apartment Cleaning - Move-out",
      description: "Deep cleaning for apartment move-out. Need professional cleaning to get security deposit back.",
      category: "Cleaning",
      price: "180",
      location: "University District, Seattle",
      date: "Nov 11, 2025",
      urgent: true,
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=300&fit=crop"
    },
    {
      id: 11,
      title: "Bookshelf Installation & Organization",
      description: "Need help installing wall-mounted bookshelves and organizing books by category.",
      category: "Assembly",
      price: "90",
      location: "Fremont, Seattle",
      date: "Nov 13, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop"
    },
    {
      id: 12,
      title: "Elderly Care Assistance",
      description: "Need someone to help with grocery shopping and light housekeeping for elderly parent.",
      category: "Delivery",
      price: "40",
      location: "Bellevue, WA",
      date: "Nov 6, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=300&fit=crop"
    },
    {
      id: 13,
      title: "Garage Organization",
      description: "Help organizing a cluttered garage. Sorting items, setting up storage solutions, and disposing of unwanted items.",
      category: "Cleaning",
      price: "140",
      location: "Kirkland, WA",
      date: "Nov 16, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=400&h=300&fit=crop"
    },
    {
      id: 14,
      title: "Window Cleaning - 2 Story House",
      description: "Professional window cleaning for a 2-story house. Inside and outside windows. Safety equipment required.",
      category: "Cleaning",
      price: "160",
      location: "Sammamish, WA",
      date: "Nov 14, 2025",
      urgent: false,
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=400&h=300&fit=crop"
    },
    {
      id: 15,
      title: "Computer Setup & Data Transfer",
      description: "Need help setting up a new computer and transferring files from old machine. Tech support required.",
      category: "Assembly",
      price: "110",
      location: "Redmond, WA",
      date: "Nov 8, 2025",
      urgent: true,
      image: "https://images.unsplash.com/photo-1547082299-de196ea013d6?w=400&h=300&fit=crop"
    }
  ];

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         task.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || 
                           task.category.toLowerCase() === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Apply sorting
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.date) - new Date(a.date);
      case 'price-high':
        return parseInt(b.price) - parseInt(a.price);
      case 'price-low':
        return parseInt(a.price) - parseInt(b.price);
      case 'urgent':
        return b.urgent - a.urgent;
      default:
        return 0;
    }
  });

  // Get tasks to display (with pagination)
  const tasksToDisplay = sortedTasks.slice(0, displayCount);
  const hasMoreTasks = sortedTasks.length > displayCount;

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
  }, [searchTerm, selectedCategory, sortBy]);

  // Update category when initialCategory prop changes
  React.useEffect(() => {
    if (initialCategory && initialCategory !== selectedCategory) {
      setSelectedCategory(initialCategory);
    }
  }, [initialCategory]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Find Tasks Near You
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Browse available tasks and start earning money today
            </p>
          </div>

          {/* Search and Filters */}
          <div className="bg-gray-50 rounded-xl p-6">
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="md:col-span-2">
                <Input
                  placeholder="Search tasks by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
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
                  <option value="newest">Newest First</option>
                  <option value="price-high">Highest Price</option>
                  <option value="price-low">Lowest Price</option>
                  <option value="urgent">Urgent First</option>
                </select>
              </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === 'all' ? 'primary' : 'ghost'}
                size="sm"
                onClick={() => setSelectedCategory('all')}
              >
                All
              </Button>
              {categories.slice(1).map(category => (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                >
                  {category.name}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Tasks Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900">
            {sortedTasks.length} {sortedTasks.length === 1 ? 'Task' : 'Tasks'} Available
            {tasksToDisplay.length < sortedTasks.length && (
              <span className="text-sm font-normal text-gray-600 ml-2">
                (Showing {tasksToDisplay.length} of {sortedTasks.length})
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
              <option value="newest">Newest First</option>
              <option value="price-high">Highest Price</option>
              <option value="price-low">Lowest Price</option>
              <option value="urgent">Urgent First</option>
            </select>
          </div>
        </div>

        {tasksToDisplay.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tasksToDisplay.map((task) => (
              <TaskCard
                key={task.id}
                {...task}
                onClick={() => console.log('View task details', task.id)}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks found</h3>
            <p className="text-gray-600 mb-4">
              Try adjusting your search terms or filters to find more tasks.
            </p>
            <Button variant="primary" onClick={() => {
              setSearchTerm('');
              setSelectedCategory('all');
              setDisplayCount(6);
            }}>
              Clear Filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {hasMoreTasks && (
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
                `Load More Tasks`
              )}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FindTasksPage;