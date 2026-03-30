import React from 'react';
import { ShieldCheck, Users, Target, Award } from 'lucide-react';

export const About = () => {
  return (
    <div className="pt-24 pb-20 px-4 bg-brand-gray min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Hero */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-6xl font-black mb-6">قصة قمر العيساوي</h1>
          <p className="text-xl text-brand-muted max-w-3xl mx-auto leading-relaxed">
            بدأنا كصفحة على فيسبوك تهدف لمساعدة العراقيين في اختيار سياراتهم بذكاء، واليوم نحن المنصة الأكبر والأكثر ثقة في سوق السيارات العراقي.
          </p>
        </div>

        {/* Mission */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24">
          <div className="rounded-[3rem] overflow-hidden shadow-2xl aspect-[4/3] bg-white p-4">
            <img src="https://graph.facebook.com/100078773019753/picture?type=large&width=720&height=720" className="w-full h-full object-contain rounded-[2rem]" referrerPolicy="no-referrer" />
          </div>
          <div className="space-y-8">
            <h2 className="text-3xl font-black">مهمتنا هي تبسيط عملية بيع وشراء السيارات</h2>
            <p className="text-brand-muted text-lg leading-relaxed">
              نحن نؤمن أن شراء سيارة هو قرار كبير، ولذلك نسعى لتوفير كافة المعلومات والنصائح التي تجعل هذا القرار سهلاً وآمناً. من خلال منصتنا، نربط البائع بالمشتري مباشرة دون تعقيدات.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-sm">
                <Target className="w-8 h-8 text-brand-accent mb-4" />
                <h3 className="font-bold mb-2">رؤيتنا</h3>
                <p className="text-sm text-brand-muted">أن نكون المرجع الأول لكل ما يخص السيارات في العراق.</p>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-sm">
                <Award className="w-8 h-8 text-brand-accent mb-4" />
                <h3 className="font-bold mb-2">قيمنا</h3>
                <p className="text-sm text-brand-muted">الشفافية، المصداقية، والتركيز على خدمة المستخدم.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-brand-dark rounded-[3rem] p-12 text-white grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-black mb-2 text-brand-accent">+414k</div>
            <div className="text-sm opacity-60">متابع حقيقي</div>
          </div>
          <div>
            <div className="text-4xl font-black mb-2 text-brand-accent">+10,000</div>
            <div className="text-sm opacity-60">سيارة مباعة</div>
          </div>
          <div>
            <div className="text-4xl font-black mb-2 text-brand-accent">18</div>
            <div className="text-sm opacity-60">محافظة نغطيها</div>
          </div>
          <div>
            <div className="text-4xl font-black mb-2 text-brand-accent">24/7</div>
            <div className="text-sm opacity-60">دعم فني</div>
          </div>
        </div>
      </div>
    </div>
  );
};
