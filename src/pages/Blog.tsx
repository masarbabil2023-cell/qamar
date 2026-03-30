import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowLeft, Play } from 'lucide-react';
import { MOCK_POSTS } from '../types';

export const Blog = () => {
  return (
    <div className="pt-24 pb-20 px-4 bg-brand-gray min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-6">نصائح ومعلومات تهمك</h1>
          <p className="text-brand-muted max-w-2xl mx-auto">دليلك الشامل لكل ما يخص السيارات في العراق، من نصائح الشراء إلى أسرار الصيانة.</p>
        </div>

        {/* Featured Post */}
        <div className="mb-16">
          <Link to={`/blog/${MOCK_POSTS[0].id}`} className="group relative block bg-white rounded-[3rem] overflow-hidden shadow-xl lg:flex items-stretch">
            <div className="lg:w-1/2 relative overflow-hidden">
              <img 
                src={MOCK_POSTS[0].image} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-dark/20" />
            </div>
            <div className="lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <span className="bg-brand-accent text-white text-xs font-bold px-4 py-1 rounded-full mb-6 inline-block w-fit">
                {MOCK_POSTS[0].category}
              </span>
              <h2 className="text-3xl md:text-4xl font-black mb-6 group-hover:text-brand-accent transition-colors">
                {MOCK_POSTS[0].title}
              </h2>
              <p className="text-brand-muted text-lg mb-8 leading-relaxed">
                {MOCK_POSTS[0].excerpt}
              </p>
              <div className="flex items-center gap-6 text-sm text-brand-muted mb-8">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  {MOCK_POSTS[0].date}
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  {MOCK_POSTS[0].author}
                </div>
              </div>
              <div className="text-brand-accent font-bold flex items-center gap-2">
                اقرأ المزيد
                <ArrowLeft className="w-5 h-5" />
              </div>
            </div>
          </Link>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['الكل', 'نصائح الشراء', 'صيانة', 'مقارنات', 'أخبار السوق'].map(cat => (
            <button key={cat} className="px-6 py-3 bg-white rounded-2xl font-bold shadow-sm hover:bg-brand-dark hover:text-white transition-all">
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_POSTS.map(post => (
            <Link key={post.id} to={`/blog/${post.id}`} className="bg-white rounded-3xl overflow-hidden shadow-md card-hover group">
              <div className="aspect-video relative overflow-hidden">
                <img src={post.image} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                <div className="absolute inset-0 bg-brand-dark/10" />
              </div>
              <div className="p-6">
                <span className="text-brand-accent text-xs font-bold mb-3 block">{post.category}</span>
                <h3 className="text-xl font-bold mb-4 group-hover:text-brand-accent transition-colors leading-tight">
                  {post.title}
                </h3>
                <p className="text-brand-muted text-sm line-clamp-2 mb-6">{post.excerpt}</p>
                <div className="flex items-center justify-between text-xs text-brand-muted">
                  <span>{post.date}</span>
                  <div className="flex items-center gap-1">
                    <User className="w-3 h-3" />
                    {post.author}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Video Section */}
        <div className="mt-24 bg-brand-dark rounded-[3rem] p-12 text-white">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl font-black mb-6">شاهد أحدث المراجعات</h2>
              <p className="text-brand-gray/60 mb-8">نقدم لك مراجعات فيديو تفصيلية لأحدث السيارات في السوق العراقي، لتراها بوضوح قبل أن تشتري.</p>
              <button className="btn-primary flex items-center gap-2">
                قناتنا على يوتيوب
                <Play className="w-5 h-5" />
              </button>
            </div>
            <div className="lg:w-1/2 aspect-video bg-white/10 rounded-3xl flex items-center justify-center relative group cursor-pointer overflow-hidden">
              <img src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-brand-accent rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-current" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
