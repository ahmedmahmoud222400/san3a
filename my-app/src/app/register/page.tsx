"use client";
import { useState } from "react";
import Link from "next/link";
type AccountType = "worker" | "client";

export default function RegisterPage() {
  const [accountType, setAccountType] = useState<AccountType>("client");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    agreeTerms: false,
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.agreeTerms) return alert("يرجى الموافقة على الشروط والخصوصية");
    console.log({ accountType, ...form });
  }

  return (<div className="min-h-screen flex" dir="ltr">
      <div className="hidden lg:flex w-1/2 bg-[#1B4332] flex-col relative overflow-hidden" dir="rtl">
        <div className="absolute top-8 right-8 z-10">
          <span className="text-white font-extrabold text-2xl tracking-tight">صنعة</span>
        </div>
        <div className="relative w-full" style={{ height: "58%" }}>
          <div className="absolute inset-0 bg-cover bg-center bg-top rounded-none"
            style={{ backgroundImage: `url('https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80')`,}}/>
        </div>
        <div className="relative z-10 flex justify-start px-6" style={{ marginTop: "-32px" }}>
          <div className="bg-white rounded-2xl px-4 py-3 shadow-lg flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-[#1B4332] flex items-center justify-center shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-bold text-gray-900">حرفيون موثوقون</div>
              <div className="text-xs text-gray-500">أكثر من 10,000 خبير في منصتنا</div>
            </div>
          </div>
        </div>
        <div className="flex-1 flex flex-col justify-center px-10 py-8">
          <h2 className="text-4xl font-extrabold text-white leading-tight mb-3">
            انضم إلى مجتمع<br/>الخبراء
          </h2>
          <p className="text-green-200 text-sm leading-relaxed max-w-xs">
            نحن نربط أصحاب المنازل بأفضل المحترفين في جميع التخصصات المنزلية.
          </p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-white">
        <div className="w-full max-w-md space-y-6">
          <div className="text-right">
            <h1 className="text-2xl font-bold text-gray-900">إنشاء حساب جديد</h1>
            <p className="text-sm text-gray-500 mt-1">ابدأ رحلتك اليوم مع منصة "صنعة" للخدمات المنزلية.</p>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2 text-right">أنا أسجّل كـ:</p>
            <div className="grid grid-cols-2 gap-3">
              <button type="button" onClick={() => setAccountType("worker")}
                className={`flex flex-col items-center gap-2 py-4 px-3 rounded-xl border-2 transition-all
                  ${accountType === "worker"
                    ? "border-[#1B4332] bg-[#1B4332]/5"
                    : "border-gray-200 hover:border-gray-300"}`}>
                <svg className={`w-6 h-6 ${accountType === "worker" ? "text-[#1B4332]" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span className={`text-sm font-semibold ${accountType === "worker" ? "text-[#1B4332]" : "text-gray-600"}`}>
                  حرفي خبير
                </span>
              </button>
              <button type="button" onClick={() => setAccountType("client")}
                className={`flex flex-col items-center gap-2 py-4 px-3 rounded-xl border-2 transition-all
                  ${accountType === "client"
                    ? "border-[#1B4332] bg-[#1B4332]/5"
                    : "border-gray-200 hover:border-gray-300" }`}>
                <svg className={`w-6 h-6 ${accountType === "client" ? "text-[#1B4332]" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span className={`text-sm font-semibold ${accountType === "client" ? "text-[#1B4332]" : "text-gray-600"}`}>
                  عميل
                </span>
              </button>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 text-right">الاسم الكامل</label>
              <input  type="text"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="محمد أحمد"
                required
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 focus:border-[#1B4332] transition text-right"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 text-right">البريد الإلكتروني</label>
              <input type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="example@gmail.com"
                required
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 focus:border-[#1B4332] transition text-right"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 text-right">رقم الهاتف</label>
              <div className="flex gap-2">
                <input type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="5X XXX XXXX"
                  required
                  className="flex-1 px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 focus:border-[#1B4332] transition text-right"/>
                <div className="px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-sm text-gray-600 flex items-center">
                  +20
                </div>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 text-right">كلمة المرور</label>
              <input type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="@••••••"
                required
                className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-gray-50 text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#1B4332]/30 focus:border-[#1B4332] transition text-right"/>
            </div>
            <div className="flex items-center gap-2 justify-end">
              <label className="text-xs text-gray-500 cursor-pointer">
                أوافق على{" "}
                <Link href="/terms" className="text-[#1B4332] hover:underline font-medium">شروط الخدمة</Link>
                {" "}و{" "}
                <Link href="/privacy" className="text-[#1B4332] hover:underline font-medium">سياسة الخصوصية</Link>
              </label>
              <input
                type="checkbox"
                name="agreeTerms"
                checked={form.agreeTerms}
                onChange={handleChange}
                className="w-4 h-4 accent-[#1B4332] cursor-pointer"/>
            </div>
            <button type="submit"
              disabled={!form.agreeTerms}
              className="w-full py-3 bg-[#1B4332] hover:bg-[#145228] text-white text-sm font-semibold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
              إنشاء حساب
            </button>
          </form>
          <p className="text-center text-sm text-gray-500">
            لديك حساب بالفعل؟{" "}
            <Link href="/login" className="text-[#1B4332] font-semibold hover:underline">
              تسجيل الدخول
            </Link>
          </p>
        </div>
      </div>
    </div>);}