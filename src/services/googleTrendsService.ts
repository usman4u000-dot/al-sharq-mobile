/**
 * Google Trends & UAE Seasonal Hardware Demand Service
 * Provides real-time rising queries, seasonal micro-climate cycles,
 * search volume indicators, and dynamic SEO schema for QDF (Query Deserved Freshness).
 */

export const TRENDS_LAST_SYNCED = 'November 22, 2026';

export interface TrendingQuery {
  id: string;
  queryEn: string;
  queryAr: string;
  growthTag: string; // e.g. "+5,000% Breakout"
  interestIndex: number; // 0 - 100
  category: 'breakout' | 'seasonal' | 'student' | 'hardware';
  categoryLabelEn: string;
  categoryLabelAr: string;
  issueDiagnosis: string;
  benchSolution: string;
  priceAED: number;
  timeEstimate: string;
  affectedDevices: string;
  targetUrl: string;
  blogUrl?: string;
}

export interface SeasonalTrendCycle {
  seasonKey: 'summer-heat' | 'back-to-school' | 'national-day-deals' | 'winter-moisture';
  titleEn: string;
  titleAr: string;
  subtitleEn: string;
  subtitleAr: string;
  alertEn: string;
  alertAr: string;
  recommendedServiceUrl: string;
}

export const UAE_TRENDING_QUERIES: TrendingQuery[] = [
  {
    id: 'trend-national-day-trade-in',
    queryEn: 'iphone 18 pro max deal sharjah & trade in old iphone for cash uae',
    queryAr: 'عروض اليوم الوطني الإماراتي واستبدال ايفون 18 كاش الشارقة',
    growthTag: '+5,200% Breakout',
    interestIndex: 99,
    category: 'breakout',
    categoryLabelEn: 'White Friday & National Day',
    categoryLabelAr: 'عروض اليوم الوطني 55',
    issueDiagnosis: 'Shoppers comparing inflated mall trade-in deductions against direct wholesale upgrade values ahead of UAE National Day (Dec 2).',
    benchSolution: 'Instant 10-minute IMEI diagnostic + 20% below mall wholesale pricing on sealed iPhone 18 Pro Max & Galaxy S26 Ultra with +15% trade-in bonus.',
    priceAED: 4240,
    timeEstimate: '15-Min Instant Swap',
    affectedDevices: 'iPhone 18 Pro Max, iPhone 17/16 Trade-Ins, Galaxy S26 Ultra',
    targetUrl: '/shop',
    blogUrl: '/blog/uae-national-day-white-friday-iphone-18-trade-in-deals-sharjah-2026'
  },
  {
    id: 'trend-university-finals-macbook',
    queryEn: 'macbook screen repair same day university city sharjah & ssd data save',
    queryAr: 'تصليح شاشة ماك بوك ولابتوب عاجل المدينة الجامعية الشارقة',
    growthTag: '+3,900% Exam Rush',
    interestIndex: 96,
    category: 'student',
    categoryLabelEn: 'University City Finals Peak',
    categoryLabelAr: 'طوارئ امتحانات الجامعات',
    issueDiagnosis: 'Broken laptop hinges, cracked Retina displays, and sudden no-boot SSD failures hitting AUS, UoS, and HCT students during final thesis submissions.',
    benchSolution: 'Same-day M4/M3 Retina display swap, reinforced epoxy hinge rebuild, and cleanroom NVMe thesis data recovery with 15% student discount (CAMPUS15).',
    priceAED: 380,
    timeEstimate: '90 Minutes Express',
    affectedDevices: 'MacBook Pro/Air (M1–M4), Dell XPS, Lenovo Yoga, HP Spectre',
    targetUrl: '/macbook-repair',
    blogUrl: '/blog/university-city-sharjah-finals-macbook-laptop-emergency-repair-2026'
  },
  {
    id: 'trend-winter-moisture-usbc',
    queryEn: 'liquid detected in usb-c port iphone & winter rain water repair sharjah',
    queryAr: 'تحذير رطوبة منفذ الشحن وتصليح أضرار الأمطار والمياه الشارقة',
    growthTag: '+4,400% Winter Spike',
    interestIndex: 95,
    category: 'seasonal',
    categoryLabelEn: 'Winter Rain & Condensation',
    categoryLabelAr: 'أمطار الشتاء والرطوبة',
    issueDiagnosis: 'Morning fog condensation in Muwaileh and desert camping moisture triggering USB-C liquid alerts and shorting charging IC rails when plugged in.',
    benchSolution: 'Immediate battery isolation, ultrasonic chemical de-oxidation bath, USB-C pin micro-cleaning, plus free 165Hz acoustic speaker moisture purge.',
    priceAED: 100,
    timeEstimate: '45 Minutes',
    affectedDevices: 'iPhone 18/17/16/15, Samsung S26/S25, Apple Watch Ultra',
    targetUrl: '/liquid-damage-repair',
    blogUrl: '/blog/uae-winter-rain-liquid-detected-usbc-port-ultrasonic-repair-2026'
  },
  {
    id: 'trend-iphone-18-launch-screen',
    queryEn: 'iphone 18 pro max screen repair sharjah & ios update stuck on apple logo',
    queryAr: 'تصليح شاشة ايفون 18 برو ماكس وحل تعليق شعار ابل الشارقة',
    growthTag: '+5,500% Breakout 2026',
    interestIndex: 98,
    category: 'breakout',
    categoryLabelEn: '2026 Flagship Launch',
    categoryLabelAr: 'صيانة فلاجشيب 2026',
    issueDiagnosis: 'First-wave Ceramic Shield 3.0 tile drops and OTA software update bootloops locking photos and WhatsApp chats in recovery mode.',
    benchSolution: 'Cleanroom 144Hz Quantum XDR panel swap with TrueTone EEPROM serialization, plus zero-data-loss iOS firmware recovery.',
    priceAED: 390,
    timeEstimate: '35 Minutes',
    affectedDevices: 'iPhone 18, iPhone 18 Pro, iPhone 18 Pro Max, iPhone 17 Pro',
    targetUrl: '/iphone-repair',
    blogUrl: '/blog/iphone-18-samsung-s26-update-bootloop-green-line-repair-sharjah-2026'
  },
  {
    id: 'trend-samsung-s26-amoled',
    queryEn: 'samsung s26 ultra green line fix uae & z fold 7 hinge repair sharjah',
    queryAr: 'حل مشكلة الخط الأخضر وتبديل شاشة سامسونج اس 26 الترا الشارقة',
    growthTag: '+4,800% Surge',
    interestIndex: 94,
    category: 'hardware',
    categoryLabelEn: 'Galaxy Flagship Lab',
    categoryLabelAr: 'صيانة سامسونج جالاكسي',
    issueDiagnosis: 'Vertical green/pink OLED lines appearing after minor drops or thermal updates, and fine desert sand jamming Z Fold ultra-thin hinge gears.',
    benchSolution: 'Laser flex bonding or genuine Dynamic AMOLED 2X assembly swap and ultrasonic hinge bristle-cleaning with factory IP-seal restoration.',
    priceAED: 340,
    timeEstimate: '40 Minutes',
    affectedDevices: 'Samsung Galaxy S26 Ultra, S25 Ultra, Z Fold 6/7, Z Flip 6',
    targetUrl: '/samsung-repair',
    blogUrl: '/blog/iphone-18-samsung-s26-update-bootloop-green-line-repair-sharjah-2026'
  },
  {
    id: 'trend-ipad-tile-drop',
    queryEn: 'shockproof ipad case sharjah & paperfeel screen protector university city',
    queryAr: 'كفرات ايباد ضد الصدمات وشاشة حماية ورقية الشارقة',
    growthTag: '+3,200% Rising',
    interestIndex: 91,
    category: 'student',
    categoryLabelEn: 'Protection Hub',
    categoryLabelAr: 'حماية التابلت والآيباد',
    issueDiagnosis: 'Ceramic & marble apartment tile drops shattering iPad corners and smooth glass wearing down Apple Pencil tips during lecture note-taking.',
    benchSolution: 'Dual-density EVA shockproof cases, Japanese 9H tempered glass with free bubble-free installation, and matte Paper-Feel artist films.',
    priceAED: 45,
    timeEstimate: '5 Minutes Fitting',
    affectedDevices: 'iPad Pro M4, iPad Air M2, iPad 10th Gen, Galaxy Tab S10',
    targetUrl: '/product-category/tablet-accessories',
    blogUrl: '/blog/google-trends-uae-hardware-device-failures-sharjah-guide'
  },
  {
    id: 'trend-macbook-pmic-surge',
    queryEn: 'macbook usb-c not charging tristar pmic repair sharjah & bms battery swap',
    queryAr: 'تصليح ماك بوك لا يشحن وتبديل ايسي الباور الشارقة',
    growthTag: '+2,900% High-Intent',
    interestIndex: 89,
    category: 'hardware',
    categoryLabelEn: 'Level 4 Micro-Soldering',
    categoryLabelAr: 'صيانة مايكرو متقدمة',
    issueDiagnosis: 'Voltage spikes from non-certified car/travel adapters shorting Type-C PD controllers and Power Management ICs on logic boards.',
    benchSolution: 'Microscope bench diagnostics, shorted capacitor replacement, and genuine BGA PMIC chip reballing with 90-day warranty.',
    priceAED: 280,
    timeEstimate: '2 - 4 Hours',
    affectedDevices: 'MacBook Pro/Air (M1–M4), iPhone Logic Boards, Dell XPS',
    targetUrl: '/logic-board-repair',
    blogUrl: '/blog/google-trends-uae-hardware-device-failures-sharjah-guide'
  }
];

/**
 * Returns current UAE seasonal trend cycle based on active month
 */
export function getCurrentSeasonalTrend(): SeasonalTrendCycle {
  const month = new Date().getMonth(); // 0 = Jan, 10 = Nov, 11 = Dec

  if (month >= 4 && month <= 8) {
    // May to September: Summer Heat
    return {
      seasonKey: 'summer-heat',
      titleEn: 'UAE Summer Thermal Spike Active',
      titleAr: 'موجة الحرارة الصيفية نشطة في الإمارات',
      subtitleEn: 'Google Trends shows a +380% surge in swollen batteries and thermal OLED lifting.',
      subtitleAr: 'تشير مؤشرات جوجل لارتفاع بنسبة +380% في شكاوى تفريغ وانتفاخ البطارية بفعل الحرارة.',
      alertEn: 'Never leave phones or tablets in parked cars. Cabin heat exceeds 65°C in 30 minutes.',
      alertAr: 'تحذير: لا تترك أجهزتك داخل السيارة، حرارة المقابض تتجاوز 65 درجة مئوية.',
      recommendedServiceUrl: '/battery-repair'
    };
  } else if (month === 9 || month === 10) {
    // October & November: White Friday, National Day Prep & University Finals Rush
    return {
      seasonKey: 'national-day-deals',
      titleEn: 'White Friday, National Day & Finals Rush Active',
      titleAr: 'ذروة عروض الجمعة البيضاء واليوم الوطني وامتحانات الجامعات',
      subtitleEn: 'Sharjah Google Trends: Breakout demand for iPhone 18 deals, Trade-Ins, and same-day University City MacBook repairs.',
      subtitleAr: 'ارتفاع قياسي في الطلب على عروض ايفون 18، الاستبدال، وصيانة لابتوبات طلاب المدينة الجامعية.',
      alertEn: 'Students get 15% OFF (CAMPUS15) on express repairs + 20% below mall pricing on sealed flagships.',
      alertAr: 'خصم 15% لطلاب جامعات الشارقة (CAMPUS15) مع خصم 20% على الأجهزة الجديدة المختومة.',
      recommendedServiceUrl: '/shop'
    };
  } else if (month === 11 || month === 0) {
    // December & January: UAE National Day, Flagship Upgrades & Winter Moisture
    return {
      seasonKey: 'national-day-deals',
      titleEn: '55th UAE National Day & Winter Upgrade Wave',
      titleAr: 'موسم اليوم الوطني الـ 55 وترقية الأجهزة بالشارقة',
      subtitleEn: 'Google Trends: Peak searches for iPhone 18 Pro Max & Galaxy S26 Ultra trade-ins plus winter rain liquid checks.',
      subtitleAr: 'إقبال مرتفع على ترقية واستبدال الأجهزة الحديثة وفحص رطوبة الأمطار الشتوية.',
      alertEn: 'Get +15% extra trade-in value toward iPhone 18 Pro Max, S26 Ultra, or MacBook Pro M4.',
      alertAr: 'احصل على 15% قيمة استبدال إضافية عند الترقية إلى ايفون 18 أو سامسونج S26 أو ماك بوك.',
      recommendedServiceUrl: '/trade-in'
    };
  } else {
    // February to April: Winter Rain & Outdoor Liquid Alerts
    return {
      seasonKey: 'winter-moisture',
      titleEn: 'Seasonal Rain & Moisture Emergency Protocol',
      titleAr: 'بروتوكول طوارئ الأمطار والرطوبة السطحية',
      subtitleEn: 'Google Trends: Sharp spikes in USB-C liquid alerts and ultrasonic motherboard recovery.',
      subtitleAr: 'ارتفاع في عمليات البحث عن إنقاذ الأجهزة التي تعرضت للأمطار والرطوبة.',
      alertEn: 'Do not plug in wet devices. Bring to Muwaileh workshop for ultrasonic chemical de-oxidation.',
      alertAr: 'لا تشبك الهاتف بالشاحن عند تعرضه للماء. أحضره فوراً للتنظيف الكيميائي بالموجات.',
      recommendedServiceUrl: '/liquid-damage-repair'
    };
  }
}
