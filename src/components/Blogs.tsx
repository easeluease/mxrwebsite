import React, { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Calendar, User, ArrowRight } from 'lucide-react';
import ThreeDBackground from './ThreeDBackground';

interface Blog {
  id: string;
  title: string;
  content: string;
  author: string;
  image_url: string | null;
  created_at: string;
}

const Blogs: React.FC = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setBlogs(data || []);
    } catch (error) {
      console.error('Error fetching blogs:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const truncateContent = (content: string, limit: number = 150) => {
    return content.length > limit ? content.substring(0, limit) + '...' : content;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700">
      <ThreeDBackground />
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-20"></div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-500 rounded-full opacity-10"></div>
          <div className="absolute bottom-20 right-10 w-48 h-48 bg-yellow-500 rounded-full opacity-5"></div>
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-white rounded-full opacity-5"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tight">
              OUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">BLOG</span>
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto mb-8" />
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed font-light tracking-wide max-w-2xl mx-auto">
              Stay updated with the latest news, insights, and stories from the robotics community
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-16 sm:py-20 bg-black/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="text-center py-12">
              <p className="text-gray-300 text-lg">Loading blogs...</p>
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-300 text-lg">No blog posts yet. Check back soon!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {blogs.map((blog) => (
                <div
                  key={blog.id}
                  className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300 group cursor-pointer hover:border-yellow-400/50 h-full flex flex-col"
                  onClick={() => setSelectedBlog(blog)}
                >
                  {/* Blog Image */}
                  {blog.image_url && (
                    <div className="relative h-48 sm:h-56 overflow-hidden">
                      <img
                        src={blog.image_url}
                        alt={blog.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  )}

                  {/* Blog Content */}
                  <div className="p-6 sm:p-8 flex flex-col flex-grow">
                    <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-yellow-400 transition-colors duration-300 line-clamp-2">
                      {blog.title}
                    </h3>

                    <p className="text-gray-300 text-sm sm:text-base mb-6 leading-relaxed flex-grow">
                      {truncateContent(blog.content)}
                    </p>

                    {/* Meta Information */}
                    <div className="space-y-2 mb-6 pt-4 border-t border-white/10">
                      <div className="flex items-center text-gray-400 text-xs sm:text-sm">
                        <User className="w-4 h-4 mr-2" />
                        <span>{blog.author}</span>
                      </div>
                      <div className="flex items-center text-gray-400 text-xs sm:text-sm">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span>{formatDate(blog.created_at)}</span>
                      </div>
                    </div>

                    {/* Read More Button */}
                    <button className="inline-flex items-center justify-center space-x-2 bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-400 hover:to-orange-400 text-blue-900 px-4 py-2 rounded-lg text-sm font-bold uppercase tracking-wide transition-all duration-300 transform group-hover:scale-105 w-full">
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Blog Detail Modal */}
      {selectedBlog && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-900 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-blue-500/30 shadow-2xl">
            <div className="p-6 sm:p-8">
              {/* Close Button */}
              <button
                onClick={() => setSelectedBlog(null)}
                className="float-right text-gray-400 hover:text-white transition-colors duration-200 text-2xl"
              >
                ×
              </button>

              {/* Blog Image */}
              {selectedBlog.image_url && (
                <img
                  src={selectedBlog.image_url}
                  alt={selectedBlog.title}
                  className="w-full h-80 object-cover rounded-xl mb-8"
                />
              )}

              {/* Blog Title */}
              <h1 className="text-3xl sm:text-4xl font-black text-white mb-6 leading-tight">
                {selectedBlog.title}
              </h1>

              {/* Meta Information */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-8 pb-6 border-b border-white/10">
                <div className="flex items-center text-gray-400">
                  <User className="w-5 h-5 mr-2" />
                  <span className="text-sm sm:text-base font-semibold">{selectedBlog.author}</span>
                </div>
                <div className="flex items-center text-gray-400">
                  <Calendar className="w-5 h-5 mr-2" />
                  <span className="text-sm sm:text-base font-semibold">{formatDate(selectedBlog.created_at)}</span>
                </div>
              </div>

              {/* Blog Content */}
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-300 text-base sm:text-lg leading-relaxed whitespace-pre-wrap">
                  {selectedBlog.content}
                </p>
              </div>

              {/* Close Button at Bottom */}
              <div className="mt-8 text-center">
                <button
                  onClick={() => setSelectedBlog(null)}
                  className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-2 rounded-lg font-bold uppercase tracking-wide transition-all duration-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Blogs;