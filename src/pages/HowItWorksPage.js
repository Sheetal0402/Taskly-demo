import React from 'react';
import Button from '../components/Button';

const HowItWorksPage = () => {
  const customerSteps = [
    {
      step: 1,
      title: "Post Your Task",
      description: "Tell us what you need done. Include details, photos, and your budget.",
      icon: "📝",
      details: "Be specific about your requirements, timeline, and any special instructions."
    },
    {
      step: 2,
      title: "Review Offers",
      description: "Receive offers from qualified Taskers in your area within minutes.",
      icon: "👥",
      details: "Compare profiles, reviews, and prices to find the perfect match."
    },
    {
      step: 3,
      title: "Choose Your Tasker",
      description: "Select the Tasker that best fits your needs and budget.",
      icon: "✅",
      details: "All Taskers are background-checked and highly rated by other customers."
    },
    {
      step: 4,
      title: "Get It Done",
      description: "Your Tasker arrives and completes your task to your satisfaction.",
      icon: "🔨",
      details: "Stay in touch through our messaging system and track progress."
    },
    {
      step: 5,
      title: "Pay Securely",
      description: "Pay through our secure platform only when the task is complete.",
      icon: "💳",
      details: "Your payment is protected and released only when you're satisfied."
    }
  ];

  const taskerSteps = [
    {
      step: 1,
      title: "Sign Up",
      description: "Create your profile and tell us about your skills and experience.",
      icon: "📱",
      details: "Complete background check and verification process."
    },
    {
      step: 2,
      title: "Browse Tasks",
      description: "Find tasks that match your skills in your area.",
      icon: "🔍",
      details: "Filter by category, location, and payment to find perfect opportunities."
    },
    {
      step: 3,
      title: "Submit Offers",
      description: "Send personalized offers to customers with your price and timeline.",
      icon: "💼",
      details: "Stand out with detailed proposals and competitive pricing."
    },
    {
      step: 4,
      title: "Complete Tasks",
      description: "Meet with customers and complete tasks with excellent service.",
      icon: "⭐",
      details: "Communicate clearly and deliver quality work to build your reputation."
    },
    {
      step: 5,
      title: "Get Paid",
      description: "Receive payment securely through our platform within 24 hours.",
      icon: "💰",
      details: "Build your ratings and earn more as a trusted Tasker."
    }
  ];

  const benefits = [
    {
      title: "Safe & Secure",
      description: "All Taskers are background-checked and identity-verified",
      icon: "🛡️"
    },
    {
      title: "Trusted Reviews",
      description: "Read genuine reviews from real customers",
      icon: "⭐"
    },
    {
      title: "Secure Payments",
      description: "Pay only when the task is completed to your satisfaction",
      icon: "🔒"
    },
    {
      title: "24/7 Support",
      description: "Our customer support team is always here to help",
      icon: "💬"
    },
    {
      title: "Flexible Scheduling",
      description: "Book tasks at times that work for your schedule",
      icon: "📅"
    },
    {
      title: "Quality Guarantee",
      description: "Satisfaction guaranteed or we'll make it right",
      icon: "✅"
    }
  ];

  const StepCard = ({ step, title, description, icon, details, isTasker = false }) => (
    <div className="relative">
      <div className="card p-8 text-center hover:transform hover:-translate-y-2 transition-all duration-300">
        <div className={`w-16 h-16 rounded-full ${isTasker ? 'bg-accent-blue' : 'bg-primary-600'} text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4`}>
          {step}
        </div>
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600 mb-4">{description}</p>
        <p className="text-sm text-gray-500">{details}</p>
      </div>
      {step < 5 && (
        <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2">
          <svg className="w-8 h-8 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-primary-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            How Taskly Works
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Getting help with everyday tasks has never been easier. 
            Whether you need something done or want to earn money helping others, 
            we've got you covered.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="primary" size="xl">
              Post a Task
            </Button>
            <Button variant="secondary" size="xl">
              Become a Tasker
            </Button>
          </div>
        </div>
      </section>

      {/* For Customers Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              For Customers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get things done around your home or office in 5 simple steps
            </p>
          </div>
          
          <div className="grid lg:grid-cols-5 gap-8">
            {customerSteps.map((step) => (
              <StepCard key={step.step} {...step} />
            ))}
          </div>
        </div>
      </section>

      {/* For Taskers Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              For Taskers
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Turn your skills into income with flexible opportunities
            </p>
          </div>
          
          <div className="grid lg:grid-cols-5 gap-8">
            {taskerSteps.map((step) => (
              <StepCard key={step.step} {...step} isTasker />
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Taskly?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're committed to providing a safe, reliable, and convenient platform for everyone
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
          </div>
          
          <div className="space-y-8">
            {[
              {
                question: "How much does Taskly cost?",
                answer: "Posting tasks is free for customers. You only pay the agreed price to your Tasker plus a small service fee. Taskers pay a service fee when they complete tasks."
              },
              {
                question: "Are Taskers background checked?",
                answer: "Yes, all Taskers undergo identity verification and background checks before they can accept tasks on our platform."
              },
              {
                question: "What if I'm not satisfied with the work?",
                answer: "We have a satisfaction guarantee. If you're not happy with the completed task, contact our support team and we'll work to make it right."
              },
              {
                question: "How do I know which Tasker to choose?",
                answer: "Review Tasker profiles, ratings, reviews from other customers, and their proposals to find the best fit for your task."
              },
              {
                question: "Is my payment secure?",
                answer: "Yes, all payments are processed securely through our platform. Payment is only released to the Tasker after you confirm the task is complete."
              }
            ].map((faq, index) => (
              <div key={index} className="card p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-primary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join the thousands of people who use Taskly to get things done and earn money
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" className="bg-white text-primary-600 hover:bg-gray-50">
              Post Your First Task
            </Button>
            <Button 
              variant="outline" 
              size="xl" 
              className="border-white text-white hover:bg-white hover:text-primary-600"
            >
              Start Earning as a Tasker
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorksPage;