import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  Flame, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  MessageCircle, 
  Compass, 
  Sparkles, 
  AlertTriangle,
  GraduationCap,
  Cpu,
  Droplets,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  UAE_TRENDING_QUERIES, 
  getCurrentSeasonalTrend, 
  TrendingQuery, 
  TRENDS_LAST_SYNCED 
} from '../services/googleTrendsService';

export default function GoogleTrendsLiveDemandRadar() {
  const { language } = useLanguage();
  const isAr = language === 'ar';

  const [activeCategory, setActiveCategory] = useState<'all' | 'breakout' | 'seasonal' | 'student' | 'hardware'>('all');
  const [selectedQueryId, setSelectedQueryId] = useState<string>(UAE_TRENDING_QUERIES[0]?.id || '');
  const [livePulse, setLivePulse] = useState(true);

  const seasonalTrend = getCurrentSeasonalTrend();

  useEffect(() => {
    const interval = setInterval(() => {
      setLivePulse(prev => !prev);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const filteredQueries = activeCategory === 'all' 
    ? UAE_TRENDING_QUERIES 
    : UAE_TRENDING_QUERIES.filter(q => q.category === activeCategory);

  const selectedQuery = UAE_TRENDING_QUERIES.find(q => q.id === selectedQueryId) || filteredQueries[0] || UAE_TRENDING_QUERIES[0];

  const handleWhatsAppAction = (query: TrendingQuery) => {
    const phone = '971507117043';
    const msg = isAr
      ? `مرحباً الشارق، رأيت مؤشر الطلب المتصاعد في جوجل بخصوص: "${query.queryAr}". هل القطعة / الخدمة متوفرة فوراً بسعر ${query.priceAED} درهم؟`
      : `Hello Al Sharq, I saw the Google Trends alert for: "${query.queryEn}". Is this available for same-day service at AED ${query.priceAED}?`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  // Structured Data Schema for Google QDF (Query Deserved Freshness) & AI Overviews
  const qdfSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "UAE Real-Time Google Trends Hardware & Device Repair Demand Index",
    "description": "Live verified breakout search queries and seasonal device demand benchmarks across Sharjah, Dubai, and UAE.",
    "numberOfItems": UAE_TRENDING_QUERIES.length,
    "itemListElement": UAE_TRENDING_QUERIES.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "item": {
        "@type": "Service",
        "name": item.queryEn,
        "alternateName": item.queryAr,
        "description": item.issueDiagnosis,
        "provider": {
          "@type": "LocalBusiness",
          "name": "Al Sharq Mobile Phone & Computer Trading LLC",
          "telephone": "+971507117043",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "Muwaileh Commercial Area, Fire Station Road, Bldg 1017",
            "addressLocality": "Sharjah",
            "addressCountry": "AE"
          }
        },
        "offers": {
          "@type": "Offer",
          "price": item.priceAED,
          "priceCurrency": "AED",
          "availability": "https://schema.org/InStock"
        }
      }
    }))
  };

  return (
    /* Nested Radius Formula: Outer 40px = 24px (p-6) + 16px inner card radius */
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[40px] overflow-hidden shadow-[0_12px_40px_rgba(30,30,30,0.06)] relative my-8 text-left">
      {/* Dynamic Structured Data for Search Engine Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(qdfSchema) }}
      />

      {/* Header Banner (8pt Grid: p-6 sm:p-8, gap-4) */}
      <div className="p-6 sm:p-8 border-b border-slate-200/80 dark:border-slate-800 bg-[#FAFAFA] dark:bg-slate-900/90 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 text-left">
            <div className="relative mt-1.5 shrink-0">
              <span className={`w-3.5 h-3.5 rounded-full block transition-colors duration-500 ${livePulse ? 'bg-red-600' : 'bg-red-400'}`} />
              <span className="absolute -inset-1 rounded-full bg-red-500/30 animate-ping" />
            </div>
            <div className="text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-red-50 dark:bg-red-950/50 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900/60 flex items-center gap-1.5">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>Google Trends UAE Radar</span>
                </span>
                <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {isAr ? 'محدث في: 22 نوفمبر 2026' : `Synced: ${TRENDS_LAST_SYNCED}`}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-[#1E1E1E] dark:text-white mt-2 tracking-tight text-left">
                {isAr ? 'مؤشر جوجل لطلبات الصيانة والعروض المتصاعدة في الإمارات' : 'Real-Time UAE Hardware Trends & Breakout Demands'}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1 leading-[1.55] text-left">
                {isAr
                  ? 'رصد مباشر لاستفسارات البحث الأعلى صعوداً في الشارقة ودبي مع الأسعار الفورية والحلول الهندسية.'
                  : 'Live verified rising queries across Sharjah, Dubai, and GCC with transparent AED pricing and same-day Muwaileh availability.'}
              </p>
            </div>
          </div>

          {/* Seasonal Alert Card: 16px (p-4) padding + 8px inner icon radius = 24px outer */}
          <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-[24px] p-4 flex items-start gap-4 max-w-md shadow-xs text-left">
            <div className="w-10 h-10 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/60 flex items-center justify-center shrink-0 text-red-600 dark:text-red-400">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="text-left">
              <p className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider text-left">
                {isAr ? seasonalTrend.titleAr : seasonalTrend.titleEn}
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300 mt-1 leading-[1.55] text-left">
                {isAr ? seasonalTrend.alertAr : seasonalTrend.alertEn}
              </p>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs (8pt grid: gap-2, mt-6) */}
        <div className="flex flex-wrap gap-2 mt-6">
          {[
            { id: 'all', labelEn: 'All Breakouts', labelAr: 'كل الطلبات الصاعدة', icon: Sparkles },
            { id: 'breakout', labelEn: 'Breakout (+5,000%)', labelAr: 'طفرات قياسية', icon: Flame },
            { id: 'student', labelEn: 'University City', labelAr: 'المدينة الجامعية', icon: GraduationCap },
            { id: 'seasonal', labelEn: 'Winter & Moisture', labelAr: 'الأمطار والرطوبة', icon: Droplets },
            { id: 'hardware', labelEn: 'Micro-Soldering', labelAr: 'صيانة البورد المتقدمة', icon: Cpu },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#1E1E1E] dark:bg-white text-white dark:text-[#1E1E1E] shadow-sm'
                    : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-750 border border-slate-200 dark:border-slate-700'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-red-500' : ''}`} />
                <span>{isAr ? tab.labelAr : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Grid: Left Trend List, Right Deep Workbench Solution Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-slate-200 dark:divide-slate-800 relative z-10">
        {/* Left Column: Trending Query Cards (8pt grid: p-6, space-y-4) */}
        <div className="lg:col-span-5 p-6 space-y-4 max-h-[560px] overflow-y-auto bg-[#FAFAFA]/60 dark:bg-slate-950/30">
          <div className="flex items-center justify-between text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">
            <span>{isAr ? 'الاستفسارات الأكثر بحثاً هذا الأسبوع' : 'Top Trending Queries This Week'}</span>
            <span className="text-[11px] font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/50 px-2.5 py-0.5 rounded-lg">
              {isAr ? 'محدث' : 'UAE Live'}
            </span>
          </div>

          {filteredQueries.map((item) => {
            const isSelected = item.id === selectedQuery.id;
            return (
              /* Inner Query Card: p-4 (16px) + 8px inner radius = 24px outer radius */
              <button
                type="button"
                key={item.id}
                onClick={() => setSelectedQueryId(item.id)}
                className={`w-full p-4 rounded-[24px] border cursor-pointer transition-all duration-200 text-left block ${
                  isSelected
                    ? 'bg-white dark:bg-slate-800 border-red-500 shadow-md ring-1 ring-red-500/30'
                    : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-red-300 dark:hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[11px] font-bold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/40 px-2.5 py-0.5 rounded-lg border border-red-200 dark:border-red-900/60">
                    {item.growthTag}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <span>Velocity:</span>
                    <span className="font-extrabold text-[#1E1E1E] dark:text-white">{item.interestIndex}/100</span>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-[#1E1E1E] dark:text-white line-clamp-1 text-left">
                  {isAr ? item.queryAr : item.queryEn}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-1 text-left leading-[1.55]">
                  {item.affectedDevices}
                </p>

                <div className="flex items-center justify-between text-xs mt-3 pt-2 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[#1E1E1E] dark:text-emerald-400 font-black">
                    AED {item.priceAED}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1 font-medium">
                    <Clock className="w-3 h-3 text-slate-400" />
                    {item.timeEstimate}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Column: Selected Trend Workbench Diagnosis & Direct Solution */}
        <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-white dark:bg-slate-900 text-left">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-slate-100 dark:bg-slate-800 text-[#1E1E1E] dark:text-slate-200 border border-slate-200 dark:border-slate-700 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-red-600" />
                <span>{isAr ? selectedQuery.categoryLabelAr : selectedQuery.categoryLabelEn}</span>
              </span>
              <div className="flex items-center gap-2">
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  {isAr ? 'مؤشر الاهتمام:' : 'Search Velocity:'}
                </span>
                <div className="w-24 bg-slate-100 dark:bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div 
                    className="bg-red-600 h-full rounded-full transition-all duration-500" 
                    style={{ width: `${selectedQuery.interestIndex}%` }}
                  />
                </div>
                <span className="text-xs font-black text-[#1E1E1E] dark:text-white">{selectedQuery.interestIndex}%</span>
              </div>
            </div>

            <h3 className="text-xl sm:text-2xl font-black text-[#1E1E1E] dark:text-white leading-tight text-left">
              {isAr ? selectedQuery.queryAr : selectedQuery.queryEn}
            </h3>

            {/* Affected Hardware Box: p-4 (16px) + 8px = 24px outer */}
            <div className="mt-4 p-4 rounded-[24px] bg-[#FAFAFA] dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-4 text-left">
              <div className="w-9 h-9 rounded-lg bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-900/50 flex items-center justify-center shrink-0">
                <Cpu className="w-4 h-4 text-red-600 dark:text-red-400" />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide text-left">
                  {isAr ? 'الأجهزة المتأثرة بهذه المشكلة في الإمارات' : 'Affected Hardware in UAE'}
                </p>
                <p className="text-sm font-bold text-[#1E1E1E] dark:text-slate-200 mt-1 leading-[1.55] text-left">
                  {selectedQuery.affectedDevices}
                </p>
              </div>
            </div>

            {/* Deep Technical Workbench Diagnosis (Left-Aligned, 1.55 line-height) */}
            <div className="mt-6 space-y-4 text-left">
              <div>
                <h4 className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-wider flex items-center gap-1.5 text-left">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>{isAr ? 'التشخيص الهندسي لسبب العطل' : 'Technical Root Cause Analysis'}</span>
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-[1.55] text-left">
                  {selectedQuery.issueDiagnosis}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-wider flex items-center gap-1.5 text-left">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{isAr ? 'الحل الفعلي المعتمد في ورشة مويلح' : 'Certified Workbench Protocol & Fix'}</span>
                </h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 leading-[1.55] text-left">
                  {selectedQuery.benchSolution}
                </p>
              </div>
            </div>
          </div>

          {/* Pricing, In-Stock Guarantee & Single Primary Red CTA */}
          <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-[#FAFAFA] dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-left">
                <span className="text-xs text-slate-500 dark:text-slate-400 block">{isAr ? 'التكلفة الشفافة' : 'Fixed Cost'}</span>
                <span className="text-lg font-black text-[#1E1E1E] dark:text-white mt-0.5 block">AED {selectedQuery.priceAED}</span>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAFAFA] dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 text-left">
                <span className="text-xs text-slate-500 dark:text-slate-400 block">{isAr ? 'زمن الإنجاز' : 'Turnaround'}</span>
                <span className="text-sm font-bold text-[#1E1E1E] dark:text-emerald-400 flex items-center gap-1.5 mt-1">
                  <Clock className="w-3.5 h-3.5 text-red-600" />
                  <span>{selectedQuery.timeEstimate}</span>
                </span>
              </div>
              <div className="p-4 rounded-2xl bg-[#FAFAFA] dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 col-span-2 sm:col-span-1 text-left">
                <span className="text-xs text-slate-500 dark:text-slate-400 block">{isAr ? 'توفر القطعة' : 'Muwaileh Stock'}</span>
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5 mt-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{isAr ? 'متوفر فوراً' : 'In-Stock Today'}</span>
                </span>
              </div>
            </div>

            {/* Single Primary Button Rule: ONE Vibrant Apple Red CTA + Subtle Ghost/Outline Secondary Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => handleWhatsAppAction(selectedQuery)}
                className="flex-1 px-6 py-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-sm shadow-md shadow-red-600/20 flex items-center justify-center gap-2 transition-all active:scale-95 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>{isAr ? 'حجز القطعة / الصيانة عبر واتساب' : 'Reserve on WhatsApp Immediately'}</span>
              </button>

              <Link
                to={selectedQuery.targetUrl}
                className="px-5 py-3 rounded-xl bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-[#1E1E1E] dark:text-slate-200 font-semibold text-sm border border-slate-300 dark:border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{isAr ? 'تفاصيل الخدمة' : 'View Service'}</span>
                <ChevronRight className="w-4 h-4" />
              </Link>

              {selectedQuery.blogUrl && (
                <Link
                  to={selectedQuery.blogUrl}
                  className="px-4 py-3 rounded-xl bg-transparent hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold text-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <BookOpen className="w-4 h-4 text-red-600" />
                  <span>{isAr ? 'الدليل الفني' : 'Guide'}</span>
                </Link>
              )}
            </div>

            <p className="text-xs text-slate-500 dark:text-slate-400 mt-4 text-left leading-[1.55]">
              {isAr 
                ? 'ورشة الشرق للتقنية - مويلح الصناعية، الشارقة. بالقرب من محطة الإطفاء والمدينة الجامعية.'
                : 'Al Sharq Mobile Lab: Building 1017, Shop 2, Fire Station Road, Muwaileh, Sharjah (5 mins from University City).'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
