"use client"
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

const BlogPage = () => {
  const [email, setEmail] = useState('');

  // Function to get tag color based on tag name
  const getTagColor = (tag: string) => {
    const tagColors: { [key: string]: { bg: string; text: string } } = {
      'Design': { bg: 'bg-purple-50', text: 'text-purple-700' },
      'Research': { bg: 'bg-blue-50', text: 'text-blue-700' },
      'Presentation': { bg: 'bg-green-50', text: 'text-pink-700' },
      'Leadership': { bg: 'bg-red-50', text: 'text-[#6B0B00]' },
      'Management': { bg: 'bg-orange-50', text: 'text-[#363F72]' },
      'Product': { bg: 'bg-indigo-50', text: 'text-[#026AA2]' },
      'Frameworks': { bg: 'bg-pink-50', text: 'text-[#C4320A]' },
      'Software Development': { bg: 'bg-teal-50', text: 'text-[#027A48]' },
      'Tools': { bg: 'bg-cyan-50', text: 'text-[#C11574]' },
      'SaaS': { bg: 'bg-amber-50', text: 'text-[#C01048]' },
      'Podcasts': { bg: 'bg-lime-50', text: 'text-[#6B0B00]' },
      'Customer Success': { bg: 'bg-emerald-50', text: 'text-[#363F72]' }
    };

    return tagColors[tag] || { bg: 'bg-gray-50', text: 'text-gray-700' };
  };

  const recentPosts = [
    {
      image: 'Image.png',
      author: 'Dana Blair',
      date: '20 Jan 2025',
      title: 'UX review presentations',
      excerpt: 'How do you create compelling presentations that wow your colleagues and impress your manager?',
      tags: ['Design', 'Research', 'Presentation']
    },
    {
      image: 'Image (1).png',
      author: 'Phoenix Baker',
      date: '19 Jan 2025',
      title: 'Migrating to Linear 101',
      excerpt: 'Linear helps streamline software projects, sprints, tasks, and bug tracking. Here\'s how to get started.',
      tags: ['Design', 'Research']
    },
    {
      image: 'Image (2).png',
      author: 'Lana Steiner',
      date: '18 Jan 2025',
      title: 'Building your API Stack',
      excerpt: 'The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.',
      tags: ['Design', 'Research']
    }
  ];

  const allPosts = [
    {
      image: 'Image (3).png',
      author: 'Alec Whitten',
      date: '17 Jan 2025',
      title: 'UX review presentations',
      excerpt: 'Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning team?',
      tags: ['Leadership', 'Management']
    },
    {
      image: 'Image (4).png',
      author: 'Demi Wilkinson',
      date: '16 Jan 2025',
      title: 'PM mental models',
      excerpt: 'Mental models are simple expressions of complex processes or relationships.',
      tags: ['Product', 'Research', 'Frameworks']
    },
    {
      image: 'Image (5).png',
      author: 'Candice Wu',
      date: '15 Jan 2025',
      title: 'What is Wireframing?',
      excerpt: 'Introduction to Wireframing and its Principles. Learn from the best in the industry.',
      tags: ['Design', 'Research']
    },
    {
      image: 'Image (6).png',
      author: 'Natali Craig',
      date: '14 Jan 2025',
      title: 'How collaboration makes us better designers',
      excerpt: 'Collaboration can make our teams stronger, and our individual designs better.',
      tags: ['Design', 'Research']
    },
    {
      image: 'Image (7).png',
      author: 'Drew Cano',
      date: '13 Jan 2025',
      title: 'Our top 10 Javascript frameworks to use',
      excerpt: 'JavaScript frameworks make development easy with extensive features and functionalities.',
      tags: ['Software Development', 'Tools', 'SaaS']
    },
    {
      image: 'Image (8).png',
      author: 'Orlando Diggs',
      date: '12 Jan 2025',
      title: 'Podcast: Creating a better CX Community',
      excerpt: 'Starting a community doesn\'t need to be complicated, but how do you get started?',
      tags: ['Podcasts', 'Customer Success']
    }
  ];

  return (
    <div className="min-h-screen bg-[#FBF8F1]">
      {/* Hero Section */}
      <section className="py-8 px-4 sm:py-12 sm:px-6">
        <p className='text-red-700 text-center text-lg sm:text-xl font-medium mb-4'>Our blog</p>
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Stories and interviews
          </h1>
          <p className="text-gray-600 text-base sm:text-lg mb-6 sm:mb-8 px-4">
            Subscribe to learn about new product features, the latest in technology,
            solutions, and updates.
          </p>
          
          {/* Email Subscribe Form */}
          <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-3 sm:mb-4 px-4">
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 px-4 py-3 sm:py-2.5 border border-gray-300 rounded-none focus:outline-none focus:ring-2 focus:ring-red-500 text-base"
            />
            <button className="px-6 py-3 sm:py-2.5 bg-red-700 text-white rounded-none hover:bg-red-800 transition-colors cursor-pointer text-base font-medium">
              Subscribe
            </button>
          </div>
          <p className="text-xs sm:text-sm text-gray-500 px-4">
            We care about your data in our <a href="#" className="underline">privacy policy</a>
          </p>
        </div>
      </section>

      {/* Recent Blog Posts */}
      <section className="py-8 px-4 sm:py-12 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 px-2">Recent blog posts</h2>
          <div className="flex flex-col lg:flex-row gap-6 sm:gap-8">
            {/* First post - takes left side */}
            <div className="lg:w-1/2">
              <div className="rounded-none overflow-hidden shadow-sm hover:shadow-md transition-shadow h-full">
                <img 
                  src={recentPosts[0].image} 
                  alt={recentPosts[0].title} 
                  className="w-full h-48 sm:h-56 md:h-64 object-cover rounded-none" 
                />
                <div className="p-4 sm:p-6">
                  <div className="text-sm text-red-800 font-medium mb-2">
                    {recentPosts[0].author} • {recentPosts[0].date}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 flex items-start justify-between">
                    <span className="pr-2">{recentPosts[0].title}</span>
                    <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0 mt-1" />
                  </h3>
                  <p className="text-gray-600 text-sm sm:text-base mb-4">{recentPosts[0].excerpt}</p>
                  <div className="flex flex-wrap gap-2">
                    {recentPosts[0].tags.map((tag, tagIdx) => {
                      const { bg, text } = getTagColor(tag);
                      return (
                        <span key={tagIdx} className={`px-3 py-1 ${bg} ${text} text-xs font-medium rounded-none`}>
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Remaining posts - stack vertically on right side */}
            <div className="lg:w-1/2 flex flex-col gap-6 sm:gap-8">
              {recentPosts.slice(1).map((post, idx) => (
                <div key={idx} className="rounded-none overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col sm:flex-row h-full">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-48 sm:w-48 sm:h-48 object-cover rounded-none flex-shrink-0" 
                  />
                  <div className="p-4 sm:p-6 flex-1">
                    <div className="text-sm text-[#6B0B00] font-medium mb-2">
                      {post.author} • {post.date}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">{post.excerpt}</p>
                    <div className="flex flex-wrap gap-2 sm:gap-3">
                      {post.tags.map((tag, tagIdx) => {
                        const { bg, text } = getTagColor(tag);
                        return (
                          <span key={tagIdx} className={`px-2 sm:px-3 py-1 ${bg} ${text} text-xs font-medium rounded-none`}>
                            {tag}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* All Blog Posts */}
      <section className="py-8 px-4 sm:py-12 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6 sm:mb-8 px-2">All blog posts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12">
            {allPosts.map((post, idx) => (
              <div key={idx} className="rounded-none overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                <img src={post.image} alt={post.title} className="w-full h-48 object-cover rounded-none" />
                <div className="p-4 sm:p-6">
                  <div className="text-sm text-[#6B0B00] font-medium mb-2">
                    {post.author} • {post.date}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2 flex items-start sm:items-center justify-between">
                    <span className="pr-2 flex-1">{post.title}</span>
                    <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0 mt-1 sm:mt-0" />
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag, tagIdx) => {
                      const { bg, text } = getTagColor(tag);
                      return (
                        <span key={tagIdx} className={`px-2 sm:px-3 py-1 ${bg} ${text} text-xs font-medium rounded-none`}>
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Pagination */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <button className="px-4 py-2 border border-gray-300 rounded-none text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer text-sm sm:text-base w-full sm:w-auto">
              ← Previous
            </button>
            <div className="flex gap-1 sm:gap-2 overflow-x-auto py-2">
              {[1, 2, 3, '...', 8, 9, 10].map((page, idx) => (
                <button
                  key={idx}
                  className={`px-3 py-2 rounded-none transition-colors cursor-pointer text-sm sm:text-base min-w-[40px] ${
                    page === 1
                      ? 'bg-purple-50 text-purple-700 font-medium'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {page}
                </button>
              ))}
            </div>
            <button className="px-4 py-2 border border-gray-300 rounded-none text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer text-sm sm:text-base w-full sm:w-auto">
              Next →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;