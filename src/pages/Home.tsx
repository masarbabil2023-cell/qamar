import React from 'react';
import { motion } from 'motion/react';
import { Search, Car, ShieldCheck, Zap, ArrowLeft, MessageCircle, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MOCK_CARS, MOCK_POSTS } from '../types';
import { CarCard } from '../components/CarCard';

export const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-brand-dark">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=2048&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10 w-full">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white leading-tight mb-6">
                قمر العيساوي... دليلك الأذكى لشراء وبيع السيارات في <span className="text-brand-accent">العراق</span>
              </h1>
              <p className="text-xl text-brand-gray/80 mb-10 leading-relaxed">
                اكتشف آلاف السيارات المعروضة، احصل على نصائح الخبراء، وتواصل مباشرة مع البائعين عبر واتساب.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link to="/listings" className="btn-primary text-lg px-8 py-4 flex items-center gap-2">
                  تصفح السيارات
                  <Search className="w-5 h-5" />
                </Link>
                <Link to="/sell" className="btn-outline border-white text-white hover:bg-white hover:text-brand-dark text-lg px-8 py-4">
                  بيع سيارتك
                </Link>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-16 flex items-center gap-8 text-white/60"
            >
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white">+5,000</span>
                <span className="text-sm">سيارة معروضة</span>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="flex flex-col">
                <span className="text-3xl font-black text-white">+100k</span>
                <span className="text-sm">متابع في العراق</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Quick Search / Brands */}
      <section className="py-12 bg-brand-gray">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white rounded-3xl p-8 shadow-xl -mt-24 relative z-20">
            <h2 className="text-2xl font-bold mb-8 text-center">ابحث حسب الماركة</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-6">
              {['تويوتا', 'هيونداي', 'كيا', 'نيسان', 'مرسيدس', 'بي ام دبليو'].map((brand) => (
                <Link 
                  key={brand} 
                  to={`/listings?brand=${brand}`}
                  className="flex flex-col items-center gap-3 p-4 rounded-2xl hover:bg-brand-gray transition-colors group"
                >
                  <div className="w-16 h-16 bg-brand-gray rounded-full flex items-center justify-center group-hover:bg-brand-accent group-hover:text-white transition-colors">
                    <Car className="w-8 h-8" />
                  </div>
                  <span className="font-bold">{brand}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Listings */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-4">أحدث السيارات المضافة</h2>
              <p className="text-brand-muted">اكتشف أفضل العروض المضافة حديثاً في السوق العراقي</p>
            </div>
            <Link to="/listings" className="text-brand-accent font-bold flex items-center gap-2 hover:underline">
              عرض الكل
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_CARS.map((car) => (
              <CarCard key={car.id} car={car} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Seyarti */}
      <section className="py-20 bg-brand-dark text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black mb-6">لماذا يثق العراقيون بـ "قمر العيساوي"؟</h2>
            <p className="text-brand-gray/60">نحن لسنا مجرد موقع إعلانات، نحن رفيقك في رحلة البحث عن السيارة المثالية.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                title: 'فحص ومصداقية', 
                desc: 'نركز على عرض السيارات النظيفة وذات الحالة الجيدة لضمان رضاك.',
                icon: <ShieldCheck className="w-10 h-10 text-brand-accent" />
              },
              { 
                title: 'تواصل مباشر', 
                desc: 'لا وسطاء، تواصل مباشرة مع صاحب السيارة عبر واتساب أو الاتصال بنقرة واحدة.',
                icon: <MessageCircle className="w-10 h-10 text-brand-accent" />
              },
              { 
                title: 'خبرة السوق', 
                desc: 'فريقنا يمتلك خبرة عميقة في سوق السيارات العراقي ويقدم لك النصيحة الصادقة.',
                icon: <Zap className="w-10 h-10 text-brand-accent" />
              }
            ].map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="mb-6">{item.icon}</div>
                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                <p className="text-brand-gray/60 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog / Advice Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-black mb-4">نصائح تهمك قبل الشراء</h2>
              <p className="text-brand-muted">مقالات وفيديوهات تعليمية لتكون خبيراً في اختيار سيارتك</p>
            </div>
            <Link to="/blog" className="text-brand-accent font-bold flex items-center gap-2 hover:underline">
              كل المقالات
              <ArrowLeft className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {MOCK_POSTS.map((post) => (
              <Link key={post.id} to={`/blog/${post.id}`} className="group relative rounded-3xl overflow-hidden aspect-[16/9] shadow-lg">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/20 to-transparent" />
                <div className="absolute bottom-0 p-8 text-white">
                  <span className="bg-brand-accent text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block">
                    {post.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-brand-accent transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-brand-gray/80 line-clamp-2">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto bg-brand-accent rounded-[3rem] p-12 text-center text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-black mb-8">هل تريد بيع سيارتك بسرعة؟</h2>
            <p className="text-xl mb-10 opacity-90">أعلن معنا الآن ليصل إعلانك لآلاف المشترين المهتمين في جميع أنحاء العراق.</p>
            <Link to="/sell" className="bg-white text-brand-accent px-12 py-5 rounded-2xl font-black text-xl shadow-2xl hover:scale-105 transition-transform inline-block">
              أضف سيارتك الآن - مجاناً
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
