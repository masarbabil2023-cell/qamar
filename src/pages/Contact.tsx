import React from 'react';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <div className="pt-24 pb-20 px-4 bg-brand-gray min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-6">تواصل معنا</h1>
          <p className="text-brand-muted max-w-2xl mx-auto">نحن هنا للإجابة على استفساراتك ومساعدتك في أي وقت.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Cards */}
          <div className="space-y-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm flex items-center gap-6">
              <div className="w-14 h-14 bg-brand-accent/10 rounded-2xl flex items-center justify-center text-brand-accent">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-brand-muted">رقم الهاتف</div>
                <div className="font-bold text-lg">07701234567</div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm flex items-center gap-6">
              <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-brand-muted">واتساب</div>
                <div className="font-bold text-lg">9647701234567</div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-sm flex items-center gap-6">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <div className="text-sm text-brand-muted">البريد الإلكتروني</div>
                <div className="font-bold text-lg">info@seyarti.iq</div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-[3rem] shadow-xl">
            <h2 className="text-2xl font-bold mb-8">أرسل لنا رسالة</h2>
            <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold">الاسم</label>
                <input type="text" className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold">رقم الهاتف</label>
                <input type="tel" className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold">الموضوع</label>
                <input type="text" className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent" />
              </div>
              <div className="md:col-span-2 space-y-2">
                <label className="text-sm font-bold">الرسالة</label>
                <textarea rows={5} className="w-full bg-brand-gray border-none rounded-2xl p-4 outline-none focus:ring-2 focus:ring-brand-accent resize-none"></textarea>
              </div>
              <div className="md:col-span-2">
                <button type="button" className="btn-primary w-full py-5 flex items-center justify-center gap-2">
                  إرسال الرسالة
                  <Send className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
