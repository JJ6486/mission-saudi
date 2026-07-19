import fs from 'fs';

const enPath = './src/i18n/en.json';
const arPath = './src/i18n/ar.json';
const missions = JSON.parse(fs.readFileSync('temp_missions.json', 'utf16le').replace(/^\uFEFF/, ''));

const enBase = JSON.parse(fs.readFileSync(enPath, 'utf-8'));
const arBase = JSON.parse(fs.readFileSync(arPath, 'utf-8'));

enBase.missions = {};
arBase.missions = {};

// Arabic Translations dictionary (mocked up by me, the LLM)
const arTrans = {
  "Start or Switch to New Job": "بدء وظيفة جديدة أو الانتقال إليها",
  "Everything you need to legally and smoothly transition into your new role.": "كل ما تحتاجه للانتقال قانونياً وبسلاسة إلى دورك الجديد.",
  "Navigate the complete process of starting a new job in Saudi Arabia, including contract authentication, medical insurance, and transferring sponsorship (if applicable).": "تنقل في العملية الكاملة لبدء وظيفة جديدة في السعودية، بما في ذلك توثيق العقد والتأمين الطبي ونقل الكفالة (إن وجد).",
  "Sign Offer Letter": "توقيع عرض العمل",
  "Review and sign the initial offer letter provided by the employer.": "مراجعة وتوقيع عرض العمل الأولي المقدم من صاحب العمل.",
  "Accept Contract on Qiwa": "قبول العقد في قوى",
  "Log in to Qiwa platform and accept the formal digital contract.": "تسجيل الدخول إلى منصة قوى وقبول العقد الرقمي الرسمي.",
  "Medical Examination": "الفحص الطبي",
  "Complete the required medical check-up at an approved center.": "إكمال الفحص الطبي المطلوب في مركز معتمد.",
  "Wait for Sponsorship Transfer": "انتظار نقل الكفالة",
  "Employer will process the sponsorship transfer via Ministry of Human Resources.": "سيقوم صاحب العمل بمعالجة نقل الكفالة عبر وزارة الموارد البشرية.",
  "Renew Iqama": "تجديد الإقامة",
  "Step-by-step guide to renewing your residency permit.": "دليل خطوة بخطوة لتجديد تصريح الإقامة الخاص بك.",
  "Ensure your legal residency status by following this guide to renew your Iqama (Residency ID) before it expires.": "تأكد من وضع إقامتك القانوني باتباع هذا الدليل لتجديد هويتك قبل انتهاء صلاحيتها.",
  "Check Expiry Date": "التحقق من تاريخ الانتهاء",
  "Verify your current Iqama expiry date on Absher.": "التحقق من تاريخ انتهاء إقامتك الحالي في أبشر.",
  "Renew Medical Insurance": "تجديد التأمين الطبي",
  "Ensure your employer has renewed your health insurance.": "تأكد من قيام صاحب العمل بتجديد تأمينك الصحي.",
  "Pay Required Fees": "دفع الرسوم المطلوبة",
  "Pay the Iqama renewal fee and work permit fee via SADAD.": "دفع رسوم تجديد الإقامة ورسوم رخصة العمل عبر سداد.",
  "Employer Renews via Muqeem": "يجدد صاحب العمل عبر مقيم",
  "Wait for your employer to process the renewal through the Muqeem platform.": "انتظر حتى يقوم صاحب العمل بمعالجة التجديد عبر منصة مقيم.",
  "Bring Family": "إحضار العائلة",
  "Apply for permanent family visas for your spouse and children.": "التقدم بطلب للحصول على تأشيرات عائلية دائمة لزوجتك وأطفالك.",
  "Guide to applying for and securing family residency visas so your dependents can live with you in Saudi Arabia.": "دليل للتقدم بطلب للحصول على تأشيرات إقامة عائلية حتى يتمكن المعالون من العيش معك في السعودية.",
  "Attest Documents": "تصديق المستندات",
  "Attest marriage and degree certificates in home country.": "تصديق شهادات الزواج والدرجات العلمية في البلد الأم.",
  "Submit Application on Absher": "تقديم الطلب في أبشر",
  "Apply for family visa through the Absher portal.": "التقدم بطلب للحصول على تأشيرة عائلية عبر بوابة أبشر.",
  "Pay Visa Fees": "دفع رسوم التأشيرة",
  "Pay the 2000 SAR fee per dependent after approval.": "دفع رسوم 2000 ريال لكل معال بعد الموافقة.",
  "Dependents Medical Test": "الفحص الطبي للمعالين",
  "Dependents must complete medical tests in their home country.": "يجب على المعالين إكمال الفحوصات الطبية في بلدهم الأم.",
  "Stamping Visa": "ختم التأشيرة",
  "Submit passports to local Saudi Embassy or VFS for stamping.": "تقديم الجوازات للسفارة السعودية المحلية أو VFS للختم.",
  "Buy Vehicle": "شراء سيارة",
  "Process of purchasing and registering a new or used car.": "عملية شراء وتسجيل سيارة جديدة أو مستعملة.",
  "Everything from finding a car to completing the transfer of ownership through Absher and securing insurance.": "كل شيء من العثور على سيارة إلى إكمال نقل الملكية عبر أبشر وتأمينها.",
  "Agree on Price": "الاتفاق على السعر",
  "Finalize the vehicle price with the seller.": "إنهاء سعر السيارة مع البائع.",
  "Vehicle Inspection (Fahas)": "الفحص الدوري (فحص)",
  "Ensure the vehicle has a valid periodic inspection certificate.": "تأكد من أن السيارة لديها شهادة فحص دوري سارية.",
  "Purchase Insurance": "شراء تأمين",
  "Buy vehicle insurance under your Iqama number.": "شراء تأمين للمركبة برقم إقامتك.",
  "Transfer Ownership via Absher": "نقل الملكية عبر أبشر",
  "Use Absher or a specialized showroom to transfer ownership.": "استخدم أبشر أو معرض متخصص لنقل الملكية.",
  "Purchase Investment Property": "شراء عقار استثماري",
  "Complete guide to buying residential or commercial real estate for citizens and expats.": "دليل شامل لشراء العقارات السكنية أو التجارية للمواطنين والمقيمين.",
  "Navigate the property purchasing process in Saudi Arabia, including checking permitted geographical zones for foreign ownership, transferring the title deed, and settling the Real Estate Transaction Tax (RETT) and REGA fees.": "تعرف على عملية شراء العقارات في السعودية، بما في ذلك المناطق الجغرافية المسموح بها، ونقل الملكية، ودفع ضريبة التصرفات العقارية ورسوم إيجار.",
  "Verify Zone Eligibility": "التحقق من أهلية المنطقة",
  "Expats must use the Saudi Properties portal to ensure the chosen property falls within an approved geographical zone.": "يجب على المقيمين استخدام بوابة العقارات السعودية للتأكد من أن العقار في منطقة معتمدة.",
  "Set Up Local Bank Account": "إعداد حساب بنكي محلي",
  "Ensure you have an active Saudi bank account registered in your name to process the financial transfer.": "تأكد من أن لديك حساب بنكي سعودي نشط مسجل باسمك.",
  "Finalize Price and Agreement": "تحديد السعر والاتفاق",
  "Negotiate the purchase price and sign the preliminary sales agreement with the seller or broker.": "التفاوض على السعر وتوقيع اتفاقية البيع الأولية.",
  "Pay RETT & REGA Fees": "دفع ضريبة التصرفات العقارية ورسوم إيجار",
  "Pay the mandatory 5% Real Estate Transaction Tax via ZATCA, plus the 2% REGA fee if you are an expat buying in restricted cities.": "دفع ضريبة التصرفات العقارية 5% عبر الزكاة، بالإضافة إلى 2% رسوم إيجار.",
  "Transfer Title Deed": "نقل صك الملكية",
  "Complete the official ownership transfer through the Real Estate Registry or Ministry of Justice (Najiz) portal.": "إكمال نقل الملكية الرسمي عبر السجل العقاري أو بوابة ناجز.",
  "Start a Business": "بدء نشاط تجاري",
  "Register your company and obtain all required commercial licenses.": "تسجيل شركتك والحصول على جميع التراخيص التجارية المطلوبة.",
  "Complete guide to establishing a business entity in Saudi Arabia — from choosing a legal structure to obtaining your commercial registration (CR) and municipal license.": "دليل شامل لتأسيس كيان تجاري في السعودية — من اختيار الهيكل القانوني إلى الحصول على السجل التجاري ورخصة البلدية.",
  "Choose Business Structure": "اختيار الهيكل التجاري",
  "Decide between sole proprietorship, LLC, or branch office.": "الاختيار بين مؤسسة فردية أو شركة ذات مسؤولية محدودة أو فرع.",
  "Reserve Trade Name": "حجز الاسم التجاري",
  "Reserve your company name via the Ministry of Commerce portal.": "حجز اسم شركتك عبر بوابة وزارة التجارة.",
  "Draft Articles of Association": "صياغة عقد التأسيس",
  "Prepare legal founding documents with a licensed attorney.": "إعداد المستندات القانونية التأسيسية مع محامي مرخص.",
  "Obtain Commercial Registration": "الحصول على السجل التجاري",
  "Register online through the MC portal and pay the CR fee.": "التسجيل عبر الإنترنت من خلال بوابة وزارة التجارة ودفع الرسوم.",
  "Subscribe to Chamber of Commerce": "الاشتراك في الغرفة التجارية",
  "Register with your local Chamber and pay annual subscription.": "التسجيل في الغرفة المحلية ودفع الاشتراك السنوي.",
  "Obtain Municipal License": "الحصول على رخصة البلدية",
  "Apply through the Balady platform for your business activity license.": "التقديم عبر منصة بلدي للحصول على رخصة نشاطك التجاري.",
  "Enroll Child in School": "تسجيل الطفل في المدرسة",
  "Register your children in public or private schools in Saudi Arabia.": "تسجيل أطفالك في المدارس الحكومية أو الخاصة في السعودية.",
  "Navigate the Noor system for public schools or direct enrollment for private/international schools. Covers age requirements, document attestation, and registration deadlines.": "تعرف على نظام نور للمدارس الحكومية أو التسجيل المباشر في المدارس الخاصة/الدولية.",
  "Research Schools": "البحث عن المدارس",
  "Compare public, private, and international schools in your area.": "قارن بين المدارس الحكومية والخاصة والدولية في منطقتك.",
  "Visit Shortlisted Schools": "زيارة المدارس المرشحة",
  "Schedule visits and interview with admissions offices.": "جدولة زيارات ومقابلات مع مكاتب القبول.",
  "Register on Noor (Public)": "التسجيل في نور (حكومي)",
  "Create an account on the Noor system for public school enrollment.": "إنشاء حساب في نظام نور للتسجيل في المدارس الحكومية.",
  "Submit Application": "تقديم الطلب",
  "Submit the complete application with all required documents.": "تقديم الطلب الكامل مع جميع المستندات المطلوبة.",
  "Pay Tuition Deposit": "دفع عربون الرسوم الدراسية",
  "Pay the required deposit to secure the enrollment spot.": "دفع العربون المطلوب لتأمين مقعد التسجيل.",
  "Exit & Re-entry Visa": "تأشيرة خروج وعودة",
  "Apply for a visa to travel outside Saudi Arabia and return.": "التقدم بطلب تأشيرة للسفر خارج السعودية والعودة.",
  "Process for obtaining a single or multiple exit/re-entry visa through Absher, including employer approval requirements and travel insurance.": "عملية الحصول على تأشيرة خروج وعودة عبر أبشر، بما في ذلك موافقة صاحب العمل والتأمين.",
  "Check Iqama Validity": "التحقق من صلاحية الإقامة",
  "Ensure your Iqama will be valid during your planned travel and return dates.": "تأكد من أن إقامتك ستكون سارية خلال تواريخ السفر والعودة.",
  "Request via Absher": "الطلب عبر أبشر",
  "Apply for the exit/re-entry visa through your Absher account.": "التقدم بطلب التأشيرة عبر حسابك في أبشر.",
  "Employer Approval": "موافقة صاحب العمل",
  "Wait for your employer to approve the visa request on Muqeem.": "انتظر حتى يوافق صاحب العمل على طلب التأشيرة في مقيم.",
  "Purchase Travel Insurance": "شراء تأمين سفر",
  "Buy travel insurance covering your destination and trip duration.": "شراء تأمين سفر يغطي وجهتك ومدة رحلتك.",
  "Report Lost Passport": "الإبلاغ عن فقدان الجواز",
  "Emergency steps to report and replace a lost or stolen passport.": "خطوات الطوارئ للإبلاغ واستبدال جواز سفر مفقود أو مسروق.",
  "Immediate action guide for reporting a lost passport to Saudi police, notifying your embassy, and obtaining an emergency travel document or replacement passport.": "دليل للإبلاغ عن الجواز المفقود للشرطة، وإبلاغ سفارتك، والحصول على وثيقة طوارئ.",
  "File Police Report": "تقديم بلاغ للشرطة",
  "Go to the nearest police station and file a lost document report immediately.": "اذهب لأقرب مركز شرطة وقدم بلاغ فقدان وثيقة فوراً.",
  "Notify Your Embassy": "إبلاغ سفارتك",
  "Contact your embassy or consulate to report the loss and begin replacement process.": "اتصل بسفارتك أو قنصليتك للإبلاغ عن الفقدان.",
  "Apply for Emergency Passport": "التقدم بطلب جواز طوارئ",
  "Submit the emergency passport application with required photos and police report.": "تقديم طلب جواز طوارئ مع الصور المطلوبة وبلاغ الشرطة.",
  "Update Iqama Records": "تحديث سجلات الإقامة",
  "Employer must update your passport details on Muqeem once you receive the new passport.": "يجب على صاحب العمل تحديث تفاصيل جوازك في مقيم.",
  "Update Absher Profile": "تحديث ملف أبشر",
  "Ensure all government portals reflect your new passport number.": "تأكد من أن جميع البوابات الحكومية تعكس رقم جوازك الجديد."
};

missions.forEach(mission => {
  const m = {
    title: mission.title,
    shortDescription: mission.shortDescription,
    detailedDescription: mission.detailedDescription,
    checklist: {},
    documents: {},
    dependencies: {},
    fees: {}
  };
  
  const mAr = {
    title: arTrans[mission.title] || mission.title,
    shortDescription: arTrans[mission.shortDescription] || mission.shortDescription,
    detailedDescription: arTrans[mission.detailedDescription] || mission.detailedDescription,
    checklist: {},
    documents: {},
    dependencies: {},
    fees: {}
  };

  mission.checklist.forEach(chk => {
    m.checklist[chk.id] = { title: chk.title, description: chk.description };
    mAr.checklist[chk.id] = { 
      title: arTrans[chk.title] || chk.title, 
      description: arTrans[chk.description] || chk.description 
    };
  });
  
  mission.documents.forEach(doc => {
    m.documents[doc.id] = { name: doc.name, description: doc.description };
    // We can just keep documents names as English for now if untranslated, or translate them on the fly if needed.
    // I'll leave them as English fallback for the ones I didn't add to arTrans.
    mAr.documents[doc.id] = { 
      name: arTrans[doc.name] || doc.name, 
      description: arTrans[doc.description] || doc.description 
    };
  });
  
  mission.dependencies.forEach((dep, idx) => {
    m.dependencies[idx] = { name: dep.name };
    mAr.dependencies[idx] = { name: arTrans[dep.name] || dep.name };
  });

  mission.fees.forEach((fee, idx) => {
    m.fees[idx] = { name: fee.name };
    mAr.fees[idx] = { name: arTrans[fee.name] || fee.name };
  });

  enBase.missions[mission.id] = m;
  arBase.missions[mission.id] = mAr;
});

// Also add categories
const catTrans = {
  "Employment": "التوظيف",
  "Residency": "الإقامة",
  "Family": "العائلة",
  "Transportation": "النقل",
  "Real Estate": "العقارات",
  "Business": "الأعمال",
  "Education": "التعليم",
  "Travel": "السفر",
  "Emergency": "الطوارئ"
};
enBase.categories = {};
arBase.categories = {};
Object.keys(catTrans).forEach(k => {
  enBase.categories[k] = k;
  arBase.categories[k] = catTrans[k];
});

fs.writeFileSync(enPath, JSON.stringify(enBase, null, 2));
fs.writeFileSync(arPath, JSON.stringify(arBase, null, 2));
