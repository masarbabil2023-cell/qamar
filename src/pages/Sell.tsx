import React from 'react';
import { Camera, Upload, CheckCircle2 } from 'lucide-react';

export const Sell = () => {
  return (
    <div className="pt-24 pb-20 px-4 bg-brand-gray min-h-screen">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-black mb-4">بيع سيارتك بسهولة</h1>
          <p className="text-brand-muted">املأ البيانات التالية وسنقوم بمراجعة إعلانك ونشره ليصل لآلاف المشترين.</p>
        </div>

        <div className="bg-white p-8 md:p-12 rounded-[3rem] shadow-xl">
          <form className="space-y-8">
            {/* Basic Info */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-r-4 border-brand-accent pr-4">معلومات السيارة</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold">الماركة</label>
                  <select className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent">
                    <option>اختر الماركة</option>
                    <option>تويوتا</option>
                    <option>هيونداي</option>
                    <option>كيا</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">الموديل</label>
                  <input type="text" placeholder="مثلاً: لاند كروزر" className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">سنة الصنع</label>
                  <input type="number" placeholder="2024" className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">السعر المطلوب ($)</label>
                  <input type="number" placeholder="مثلاً: 25000" className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
              </div>
            </div>

            {/* Photos */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-r-4 border-brand-accent pr-4">صور السيارة</h2>
              <div className="border-2 border-dashed border-brand-gray rounded-[2rem] p-12 text-center hover:border-brand-accent transition-colors cursor-pointer group">
                <div className="w-16 h-16 bg-brand-gray rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-brand-accent group-hover:text-white transition-colors">
                  <Camera className="w-8 h-8" />
                </div>
                <p className="font-bold mb-2">اضغط هنا لرفع الصور</p>
                <p className="text-xs text-brand-muted">يمكنك رفع حتى 10 صور (JPG, PNG)</p>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-6">
              <h2 className="text-xl font-bold border-r-4 border-brand-accent pr-4">معلومات التواصل</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold">الاسم الكامل</label>
                  <input type="text" className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold">رقم الهاتف</label>
                  <input type="tel" placeholder="0770..." className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent" />
                </div>
              </div>
            </div>

            <button type="button" className="w-full btn-primary py-5 text-xl">
              إرسال الإعلان للمراجعة
            </button>
            
            <div className="flex items-center justify-center gap-2 text-sm text-brand-muted">
              <CheckCircle2 className="w-4 h-4 text-green-500" />
              بإرسالك الإعلان، أنت توافق على شروط الاستخدام.
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
