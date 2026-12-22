import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftIcon, BellAlertIcon, ChartBarSquareIcon, ClipboardDocumentCheckIcon, DocumentMagnifyingGlassIcon, ShieldCheckIcon, SparklesIcon } from '@heroicons/react/24/outline';

const services = [
  { icon: BellAlertIcon, title: 'رصد و هشدار فرصت‌ها', body: 'فرصت‌های مرتبط با حوزه فعالیت و توان شرکت را پیدا کنید و تغییرات و مهلت‌ها را از دست ندهید.' },
  { icon: DocumentMagnifyingGlassIcon, title: 'تحلیل اسناد معامله', body: 'شرایط شرکت، مدارک، تضامین، زمان‌بندی و ریسک‌های مهم اسناد را به چک‌لیست قابل اقدام تبدیل کنید.' },
  { icon: ChartBarSquareIcon, title: 'ارزیابی اقتصادی فرصت', body: 'هزینه تأمین و اجرا، سرمایه در گردش، شرایط پرداخت و حاشیه سود احتمالی را کنار هم ببینید.' },
  { icon: ClipboardDocumentCheckIcon, title: 'همراهی کارشناسی', body: 'در پرونده‌های پیچیده، تحلیل هوش مصنوعی با بررسی و راهنمایی کارشناس انسانی تکمیل می‌شود.' },
];

const steps = [
  ['۱', 'شناخت کسب‌وکار', 'حوزه فعالیت، کالاها و خدمات، محدوده جغرافیایی و توان اجرایی خود را مشخص کنید.'],
  ['۲', 'کشف و غربال فرصت', 'فرصت‌های متناسب را از میان داده‌های در دسترس و مجاز شناسایی کنید.'],
  ['۳', 'تحلیل و تصمیم', 'شرایط، هزینه، ریسک و مهلت را بررسی کنید؛ سپس آگاهانه تصمیم بگیرید.'],
];

function App() {
  return (
    <main dir="rtl" className="min-h-screen overflow-hidden bg-[#f7faf9] text-slate-800">
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 lg:px-8">
        <a href="#home" className="flex items-center gap-3" aria-label="تدارک‌یاب، صفحه اصلی">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-xl font-black text-white">ت</span>
          <span><strong className="block text-xl font-extrabold tracking-tight">تدارک‌یاب</strong><small className="text-xs text-slate-500">هوشمندی فرصت‌های تجاری</small></span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 md:flex">
          <a className="hover:text-emerald-700" href="#services">خدمات</a>
          <a className="hover:text-emerald-700" href="#how">نحوه کار</a>
          <a className="hover:text-emerald-700" href="#why">چرا تدارک‌یاب؟</a>
        </nav>
        <a href="#contact" className="rounded-xl bg-emerald-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800">درخواست مشاوره <ArrowLeftIcon className="mr-1 inline h-4 w-4" /></a>
      </header>

      <section id="home" className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-12 lg:grid-cols-[1.05fr_.95fr] lg:px-8 lg:pb-28 lg:pt-20">
        <div className="pointer-events-none absolute -right-40 -top-28 h-[34rem] w-[34rem] rounded-full bg-emerald-100/70 blur-3xl" />
        <div className="relative">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-4 py-2 text-xs font-bold text-emerald-800"><SparklesIcon className="h-4 w-4" /> تصمیم بهتر، پیش از ورود به معامله</div>
          <h1 className="max-w-2xl text-4xl font-black leading-[1.45] tracking-tight text-slate-900 md:text-6xl">فرصت را پیدا کن؛ <span className="text-emerald-700">هوشمندانه اقدام کن.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-9 text-slate-600">تدارک‌یاب دستیار هوشمند کسب‌وکارها برای کشف، ارزیابی و پیگیری فرصت‌های تجاری است؛ از مناقصه و مزایده تا نیاز بازار و تأمین کالا و خدمات.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contact" className="rounded-xl bg-emerald-700 px-6 py-3.5 font-bold text-white shadow-lg shadow-emerald-900/10 transition hover:-translate-y-0.5 hover:bg-emerald-800">شروع گفت‌وگو <ArrowLeftIcon className="mr-2 inline h-4 w-4" /></a>
            <a href="#services" className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 font-bold text-slate-700 transition hover:border-emerald-300 hover:text-emerald-800">آشنایی با خدمات</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-500">
            <span className="flex items-center gap-2"><ShieldCheckIcon className="h-5 w-5 text-emerald-700" /> تحلیل مستند و قابل پیگیری</span>
            <span className="flex items-center gap-2"><SparklesIcon className="h-5 w-5 text-emerald-700" /> هوش مصنوعی + کارشناس</span>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="relative mx-auto w-full max-w-xl">
          <div className="rounded-[2rem] border border-emerald-100 bg-white p-5 shadow-2xl shadow-emerald-900/10 md:p-7">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div><p className="text-xs font-bold text-emerald-700">نمای مفهومی محصول</p><h2 className="mt-1 text-xl font-extrabold">مرکز تصمیم‌یار فرصت</h2></div>
              <span className="rounded-xl bg-emerald-50 p-3 text-emerald-700"><ChartBarSquareIcon className="h-7 w-7" /></span>
            </div>
            <div className="mt-5 space-y-3">
              <div className="rounded-2xl bg-slate-50 p-4"><div className="flex items-center justify-between"><span className="font-bold">کشف فرصت</span><span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">نمونه نمایشی</span></div><p className="mt-2 text-sm text-slate-500">فرصت‌های مرتبط با حوزه فعالیت شرکت</p><div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200"><div className="h-full w-4/5 rounded-full bg-emerald-600" /></div></div>
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-100 p-4"><p className="text-xs text-slate-500">تناسب با شرکت</p><p className="mt-2 text-2xl font-black text-slate-800">ارزیابی</p></div>
                <div className="rounded-2xl border border-slate-100 p-4"><p className="text-xs text-slate-500">ریسک و هزینه</p><p className="mt-2 text-2xl font-black text-slate-800">تحلیل</p></div>
              </div>
              <div className="rounded-2xl bg-emerald-700 p-4 text-white"><div className="flex items-center gap-2 text-sm font-bold"><ShieldCheckIcon className="h-5 w-5" /> تصمیم بر پایه شواهد</div><p className="mt-2 text-sm leading-7 text-emerald-50">هیچ فرصت صرفاً به‌دلیل مبلغ بالا پیشنهاد نمی‌شود؛ هزینه، توان اجرا و ریسک نیز باید سنجیده شوند.</p></div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 -z-10 h-40 w-40 rounded-full bg-cyan-100 blur-2xl" />
        </motion.div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl"><p className="font-bold text-emerald-700">خدمات تدارک‌یاب</p><h2 className="mt-3 text-3xl font-black leading-relaxed text-slate-900 md:text-4xl">از دیدن فرصت تا تصمیم قابل دفاع</h2><p className="mt-3 leading-8 text-slate-600">هدف، زیادکردن تعداد آگهی‌ها نیست؛ کمک به انتخاب فرصت‌هایی است که با توان و اقتصاد کسب‌وکار شما تناسب دارند.</p></div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(({icon: Icon,title,body}) => <article key={title} className="rounded-2xl border border-slate-100 bg-[#fbfdfc] p-6 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"><span className="inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700"><Icon className="h-7 w-7" /></span><h3 className="mt-5 text-lg font-extrabold">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-600">{body}</p></article>)}
          </div>
        </div>
      </section>

      <section id="how" className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="text-center"><p className="font-bold text-emerald-700">مسیر استفاده</p><h2 className="mt-3 text-3xl font-black text-slate-900">سه گام تا تصمیم بهتر</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">{steps.map(([n,title,body]) => <div key={n} className="relative rounded-2xl border border-slate-200 bg-white p-7"><span className="text-4xl font-black text-emerald-200">{n}</span><h3 className="mt-4 text-xl font-extrabold">{title}</h3><p className="mt-3 text-sm leading-8 text-slate-600">{body}</p></div>)}</div>
        </div>
      </section>

      <section id="why" className="bg-slate-900 py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 lg:grid-cols-2 lg:px-8"><div><p className="font-bold text-emerald-300">نگاه متفاوت</p><h2 className="mt-3 text-3xl font-black leading-relaxed">هر فرصت، ارزش ورود ندارد.</h2><p className="mt-4 leading-9 text-slate-300">مبلغ معامله به‌تنهایی معیار سود نیست. تدارک‌یاب باید شرایط احراز، تضامین، هزینه تأمین و اجرا، سرمایه در گردش، زمان پرداخت، رقابت و ریسک را کنار هم قرار دهد.</p></div><div className="grid gap-3 sm:grid-cols-2">{['تناسب با توان شرکت','هزینه و حاشیه سود','تضامین و تعهدات','مهلت و شرایط پرداخت'].map(x=><div key={x} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-5"><ShieldCheckIcon className="h-5 w-5 text-emerald-300" /> <span className="font-bold">{x}</span></div>)}</div></div>
      </section>

      <section id="contact" className="py-20">
        <div className="mx-auto max-w-4xl rounded-[2rem] bg-emerald-50 px-6 py-12 text-center md:px-12"><p className="font-bold text-emerald-800">گام بعدی</p><h2 className="mt-3 text-3xl font-black text-slate-900">فرصت‌های کسب‌وکارتان را هوشمندانه‌تر بررسی کنید.</h2><p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">برای دریافت اطلاعات و اعلام نیازمندی‌های کسب‌وکارتان، با تیم تدارک‌یاب در ارتباط باشید.</p><a href="mailto:hello@tadarokyab.ir?subject=%D8%AF%D8%B1%D8%AE%D9%88%D8%A7%D8%B3%D8%AA%20%D9%85%D8%B4%D8%A7%D9%88%D8%B1%D9%87%20%D8%AA%D8%AF%D8%A7%D8%B1%DA%A9%E2%80%8C%DB%8C%D8%A7%D8%A8" className="mt-7 inline-flex items-center rounded-xl bg-emerald-700 px-7 py-3.5 font-bold text-white transition hover:bg-emerald-800">ارتباط با تدارک‌یاب <ArrowLeftIcon className="mr-2 h-4 w-4" /></a><p className="mt-3 text-xs text-slate-500">این نشانی ایمیل باید پیش از انتشار عمومی تأیید شود.</p></div>
      </section>

      <footer className="border-t border-slate-200 bg-white py-7"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 text-xs text-slate-500 sm:flex-row lg:px-8"><span>© تدارک‌یاب — تمامی حقوق محفوظ است.</span><span>فرصت را پیدا کن، هوشمندانه اقدام کن.</span></div></footer>
    </main>
  );
}

export default App;
