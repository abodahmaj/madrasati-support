const PROBLEMS = [
  {
    id: "tawakkalna-account",
    accent: "blue",
    title: "لا أعرف حساب الطالب أو البريد التعليمي",
    desc: "استخراج اسم المستخدم وكلمة المرور لأول مرة من توكلنا",
    icon: `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    steps: [
      {
        title: "افتح تطبيق توكلنا خدمات",
        body: `<p>سجّل الدخول إلى تطبيق <strong>توكلنا</strong> أو <strong>توكلنا خدمات</strong> على جوال ولي الأمر (أو الطالب).</p>
               <ul><li>تأكد من تحديث التطبيق لآخر إصدار.</li><li>إذا كان الطالب تابعاً، يجب أن يكون مضافاً في أفراد الأسرة بحساب ولي الأمر.</li></ul>`,
        tip: "لا تحتاج للاتصال بالمدرسة للحصول على البريد؛ بيانات منصة مدرستي متوفرة مباشرة في توكلنا."
      },
      {
        title: "ادخل إلى بيانات منصة مدرستي",
        body: `<ol>
                <li>من الشاشة الرئيسية في توكلنا، اختر تبويب <strong>الخدمات</strong>.</li>
                <li>اختر <strong>خدمات التعليم</strong> ثم اضغط على <strong>معلومات منصة مدرستي</strong>.</li>
                <li>اختر اسم الطالب المطلوب ليظهر لك <strong>اسم المستخدم (البريد الإلكتروني التعليمي)</strong>.</li>
               </ol>`,
        video: {
          title: "فيديو: معرفة إيميل الطالب في مدرستي من توكلنا",
          url: "https://www.youtube.com/watch?v=Rv5HhRuZH2o"
        }
      },
      {
        title: "أرسل كلمة المرور المؤقتة",
        body: `<p>أسفل اسم المستخدم في توكلنا، اضغط على زر <strong>«إرسال كلمة المرور»</strong> أو <strong>«إعادة تعيين كلمة المرور»</strong>.</p>
               <p>ستصلك رسالة نصية (SMS) على جوالك المسجل تحتوي على كلمة المرور المؤقتة.</p>`,
        video: {
          title: "فيديو قصير: استخراج اسم المستخدم من توكلنا خدمات",
          url: "https://www.youtube.com/shorts/N51SMlGJkE0"
        }
      },
      {
        title: "سجّل الدخول في منصة مدرستي وغيّر كلمة المرور",
        body: `<ol>
                <li>افتح منصة مدرستي واضغط على <strong>«الدخول بحساب مايكروسوفت»</strong> (وليس نفاذ).</li>
                <li>أدخل البريد الإلكتروني الذي نسخته من توكلنا، ثم كلمة المرور المؤقتة.</li>
                <li>سيطلب منك النظام إنشاء <strong>كلمة مرور جديدة</strong> (حروف إنجليزية كبيرة وصغيرة + أرقام + رمز مثل @ أو #).</li>
               </ol>`,
        link: {
          label: "فتح منصة مدرستي الآن",
          url: "https://schools.madrasati.sa"
        },
        isFinal: true
      }
    ]
  },
  {
    id: "forgot-password",
    accent: "teal",
    title: "نسيت كلمة المرور أو أريد تغييرها",
    desc: "استعادة كلمة السر عبر توكلنا أو مايكروسوفت",
    icon: `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
    steps: [
      {
        title: "الحل الأسرع: إعادة التعيين من تطبيق توكلنا",
        body: `<ol>
                <li>افتح تطبيق <strong>توكلنا</strong> بحساب ولي الأمر ← <strong>الخدمات</strong> ← <strong>خدمات التعليم</strong> ← <strong>معلومات منصة مدرستي</strong>.</li>
                <li>اختر اسم الطالب ثم اضغط على <strong>«إعادة تعيين كلمة المرور»</strong>.</li>
                <li>تصل رسالة SMS بكلمة مرور مؤقتة خلال لحظات.</li>
               </ol>`,
        video: {
          title: "فيديو: استعادة كلمة مرور مدرستي عبر توكلنا (حساب ولي الأمر)",
          url: "https://www.youtube.com/watch?v=708ej4zwf0o"
        }
      },
      {
        title: "الطريقة البديلة: عبر صفحة مايكروسوفت",
        body: `<p>إذا كان رقم الجوال أو البريد البديل مربوطاً مسبقاً في حساب مايكروسوفت:</p>
               <ol>
                <li>في شاشة دخول مايكروسوفت، اضغط على <strong>«يتعذر عليك الوصول إلى حسابك؟»</strong> أو <strong>«نسيت كلمة المرور»</strong>.</li>
                <li>أدخل البريد التعليمي والرمز المرئي الظاهر في الصورة.</li>
                <li>اختر التحقق عبر رسالة SMS أو البريد البديل ثم عيّن كلمة مرور جديدة.</li>
               </ol>`,
        video: {
          title: "فيديو: تسجيل واستعادة كلمة المرور في منصة مدرستي",
          url: "https://www.youtube.com/watch?v=dXqtJlga0Zs"
        }
      },
      {
        title: "تفعيل كلمة المرور الجديدة",
        body: `<p>ادخل الآن إلى منصة مدرستي واختر <strong>الدخول بحساب مايكروسوفت</strong>، ثم أدخل كلمة المرور الجديدة واحفظها في مكان آمن.</p>`,
        tip: "تأكد أن لوحة المفاتيح باللغة الإنجليزية عند كتابة البريد وكلمة المرور، وتأكد من عدم وجود مسافات فارغة بعد البريد.",
        link: {
          label: "الدخول إلى منصة مدرستي",
          url: "https://schools.madrasati.sa"
        },
        isFinal: true
      }
    ]
  },
  {
    id: "account-locked",
    accent: "amber",
    title: "رسالة «الحساب خطأ» أو «الحساب مقفل»",
    desc: "فك قفل حساب مايكروسوفت وتصحيح طريقة الدخول",
    icon: `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`,
    steps: [
      {
        title: "تأكد من مسار الدخول الصحيح",
        body: `<p>كثير من رسائل «الحساب خطأ» سببها اختيار زر دخول غير صحيح:</p>
               <ul>
                <li>يجب الضغط على <strong>«الدخول بحساب مايكروسوفت (للكادر التعليمي والطلاب)»</strong>.</li>
                <li>لا تستخدم بريدك الشخصي (Gmail أو Hotmail)، بل استخدم البريد التعليمي الوزاري المأخوذ من توكلنا.</li>
               </ul>`,
        tip: "جرّب الدخول من نافذة تصفح خفي (Incognito) للتأكد من عدم حفظ المتصفح لبريد قديم خاطئ."
      },
      {
        title: "إذا ظهرت رسالة «الحساب مقفل» (Account Locked)",
        body: `<p>يُقفل الحساب مؤقتاً عند تكرار إدخال كلمة مرور خاطئة عدة مرات.</p>
               <ul>
                <li>انتظر من <strong>15 إلى 30 دقيقة</strong> دون محاولات جديدة؛ غالباً يُفك القفل تلقائياً.</li>
                <li>بعدها استعد كلمة المرور عبر تطبيق <strong>توكلنا</strong> قبل المحاولة مجدداً.</li>
               </ul>`,
        video: {
          title: "فيديو: طريقة تفعيل حساب منصة مدرستي للطلاب والمعلمين",
          url: "https://www.youtube.com/watch?v=Y6TXnfsnczs"
        }
      },
      {
        title: "إذا استمر القفل في مايكروسوفت",
        body: `<p>بما أن حساب مدرستي حساب مؤسسي تابع للوزارة، إذا لم يُفك القفل بعد الانتظار واستعادة كلمة المرور من توكلنا، فالحل النهائي يكون عبر <strong>مسؤول المنصة / الإحصاء بالمدرسة</strong> لفك القفل من لوحة تحكم المدرسة.</p>`,
        isFinal: true
      }
    ]
  },
  {
    id: "authenticator-mfa",
    accent: "indigo",
    title: "طلب تطبيق التوثيق (Authenticator)",
    desc: "مشكلة المصادقة الثنائية أو تغيير الجوال",
    icon: `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    steps: [
      {
        title: "ضبط وقت الجوال تلقائياً",
        body: `<p>إذا كان تطبيق <strong>Microsoft Authenticator</strong> مثبتاً لديك لكن الرموز ترفض الدخول:</p>
               <ol>
                <li>ادخل لإعدادات الجوال ← التاريخ والوقت.</li>
                <li>فعّل خيار <strong>التعيين التلقائي (Automatic Date & Time)</strong>؛ لأن أي فرق ثوانٍ يبطل رمز التحقق.</li>
               </ol>`,
        video: {
          title: "فيديو: حل مشكلة حماية الحساب وتحميل Microsoft Authenticator",
          url: "https://www.youtube.com/watch?v=oCNm8XEQay4"
        }
      },
      {
        title: "جرب «تسجيل الدخول بطريقة أخرى»",
        body: `<p>إذا غيّرت جوالك أو حذفت التطبيق وتظهر لك شاشة تطلب رمز Authenticator:</p>
               <ol>
                <li>اضغط على رابط <strong>«تسجيل الدخول بطريقة أخرى» (Sign in another way)</strong> أسفل مربع الرمز.</li>
                <li>اختر استلام رسالة نصية (SMS) أو مكالمة إذا كانت مفعلة مسبقاً.</li>
               </ol>`,
        video: {
          title: "فيديو: طريقة تفعيل التحقق الثنائي في مدرستي",
          url: "https://www.youtube.com/watch?v=WCViVUKe1to"
        }
      },
      {
        title: "في حال عدم ظهور أي طريقة بديلة",
        body: `<p>عند حذف التطبيق دون وجود رقم جوال بديل مربوط، لا يمكن فتح الحساب ذاتياً.</p>
               <p>يلزم هنا التواصل مع <strong>مسؤول الدعم بالمدرسة</strong> لعمل <strong>«إعادة تعيين المصادقة الثنائية»</strong> لحساب الطالب، وبعدها ستتمكن من الدخول وإعادة الربط على الجوال الجديد.</p>`,
        isFinal: true
      }
    ]
  },
  {
    id: "shared-phone",
    accent: "emerald",
    title: "أكثر من طالب على نفس الجوال",
    desc: "تعارض حسابات الإخوة في مدرستي وتيمز",
    icon: `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    steps: [
      {
        title: "إضافة حسابات الأبناء داخل تطبيق تيمز",
        body: `<p>يدعم تطبيق <strong>Microsoft Teams</strong> إضافة أكثر من حساب والتبديل بينهم بضغطة واحدة:</p>
               <ol>
                <li>افتح تطبيق تيمز بحساب الطالب الأول.</li>
                <li>اضغط على <strong>صورة الملف الشخصي</strong> (أو الحرف الأول من الاسم) في أعلى الشاشة.</li>
                <li>اختر <strong>إضافة حساب (Add account)</strong> وأدخل بيانات الطالب الثاني.</li>
                <li>قبل حصة كل طالب، بدّل الحساب من نفس القائمة في أعلى التطبيق.</li>
               </ol>`,
        video: {
          title: "فيديو: تسجيل الدخول بأكثر من حساب في تيمز موبايل والتنقل بينها",
          url: "https://www.youtube.com/watch?v=NUFhQn2VofQ"
        }
      },
      {
        title: "منع تداخل الحسابات في متصفح الجوال",
        body: `<p>عند فتح منصة مدرستي من المتصفح، غالباً ما يفتح المتصفح حساب الطالب الأول تلقائياً:</p>
               <ul>
                <li>افتح حساب الطالب الأول في المتصفح العادي (Chrome أو Safari).</li>
                <li>افتح حساب الطالب الثاني في <strong>«نافذة تصفح خفي» (Incognito / Private)</strong> أو في متصفح آخر مختلف.</li>
                <li>عند ظهور حساب قديم في شاشة مايكروسوفت، اختر <strong>«استخدام حساب آخر»</strong>.</li>
               </ul>`
      },
      {
        title: "إذا تزامنت حصص الأخوين في نفس الوقت",
        body: `<p>لديك حلان عمليان على نفس الجوال:</p>
               <ul>
                <li><strong>تطبيق + متصفح:</strong> الطالب الأول يدخل عبر <strong>تطبيق تيمز</strong>، والطالب الثاني يدخل عبر موقع <span dir="ltr">teams.microsoft.com</span> من المتصفح (مع تفعيل «عرض سطح المكتب» إذا لزم).</li>
                <li><strong>في هواتف أندرويد:</strong> يمكنك تفعيل ميزة <strong>التطبيقات المزدوجة (Dual Apps)</strong> من إعدادات الهاتف لإنشاء نسخة ثانية مستقلة تماماً من تطبيق Teams.</li>
               </ul>`,
        link: {
          label: "فتح تيمز عبر المتصفح (Web)",
          url: "https://teams.microsoft.com"
        },
        isFinal: true
      }
    ]
  },
  {
    id: "browser-cleanup",
    accent: "teal",
    title: "خطأ تسجيل الدخول من نفس المتصفح (تنظيف المتصفح)",
    desc: "تداخل جلسات أكثر من طالب ومسح الكوكيز في كروم وسفاري",
    icon: `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    steps: [
      {
        title: "لماذا يظهر خطأ عند دخول أكثر من طالب من نفس المتصفح؟",
        body: `<p>يحتفظ المتصفح ببيانات وجلسة الطالب الأول (Cookies)، وعند محاولة دخول الطالب الثاني يحدث تعارض في جلسة مايكروسوفت فتظهر رسالة خطأ أو يُفتح الحساب السابق تلقائياً.</p>`,
        tip: "قبل تنظيف المتصفح، جرّب الضغط على «تسجيل الخروج» من منصة مدرستي، أو اختر «استخدام حساب آخر» إذا ظهرت قائمة الحسابات."
      },
      {
        title: "تنظيف متصفح جوجل كروم (Chrome)",
        body: `<ul>
                <li><strong>على الجوال:</strong> افتح كروم ← النقاط الثلاث (⋮) ← <strong>الإعدادات</strong> ← <strong>الخصوصية والأمان</strong> ← <strong>محو بيانات التصفح</strong> ← حدد <strong>ملفات تعريف الارتباط (Cookies)</strong> و<strong>الصور والملفات المخزنة مؤقتاً (Cache)</strong> ← <strong>مسح البيانات</strong>.</li>
                <li><strong>على الكمبيوتر:</strong> اضغط <span dir="ltr">Ctrl + Shift + Delete</span> ← اختر <strong>جميع الأوقات</strong> ← حدد الكوكيز والملفات المؤقتة فقط (اترك كلمات المرور دون تحديد) ← <strong>محو البيانات</strong>.</li>
               </ul>`
      },
      {
        title: "تنظيف متصفح سفاري (Safari) على الآيفون والآيباد",
        body: `<ol>
                <li>افتح <strong>الإعدادات (Settings)</strong> في الجهاز ← اختر <strong>Safari</strong>.</li>
                <li>اضغط على <strong>«مسح سجل التاريخ وبيانات الموقع»</strong> وأكّد الاختيار.</li>
               </ol>`,
        tip: "لمسح بيانات مدرستي ومايكروسوفت فقط دون باقي المواقع: الإعدادات ← Safari ← متقدم ← بيانات الموقع ← ابحث عن madrasati و microsoft واحذفها."
      },
      {
        title: "الحل الدائم لمنع تكرار المشكلة مستقبلاً",
        body: `<ul>
                <li><strong>على الجوال:</strong> افتح حساب الطالب الثاني في <strong>«نافذة تصفح خفي» (Incognito / Private)</strong> أو استخدم متصفحاً ثانياً (مثلاً Chrome للأول وSafari أو Edge للثاني).</li>
                <li><strong>على الكمبيوتر:</strong> استخدم ميزة <strong>الملفات الشخصية (Profiles)</strong> في كروم أو إيدج بإنشاء ملف مستقل باسم كل طالب من أيقونة الصورة أعلى المتصفح.</li>
               </ul>`,
        video: {
          title: "فيديو: تسجيل الدخول بأكثر من حساب على نفس المتصفح وفي نفس الوقت",
          url: "https://www.youtube.com/watch?v=cq1KrVrYxNY"
        },
        isFinal: true
      }
    ]
  },
  {
    id: "teams-not-opening",
    accent: "rose",
    title: "لا تفتح الحصة في مايكروسوفت تيمز",
    desc: "رسالة «أنت غير مسجل» أو تعليق التطبيق على الجوال",
    icon: `<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
    steps: [
      {
        title: "طابق الحساب في تيمز مع الحساب في مدرستي",
        body: `<p>أشهر سبب لظهور رسالة <strong>«أنت غير مسجل في هذا الاجتماع»</strong> هو أن منصة مدرستي مفتوحة بحساب الطالب، بينما تطبيق تيمز مسجّل فيه حساب شخصي أو حساب أخ آخر.</p>
               <p>افتح تطبيق تيمز وتأكد من تسجيل الخروج من أي بريد شخصي، وتفعيل <strong>نفس البريد التعليمي</strong> الموجود في منصة مدرستي.</p>`
      },
      {
        title: "تنظيف الذاكرة المؤقتة للتطبيق (Cache)",
        body: `<p>إذا علق تيمز على شاشة «يرجى الانتظار» أو رفض الفتح:</p>
               <ul>
                <li><strong>للآيفون (iPhone):</strong> الإعدادات ← عام ← مساحة تخزين iPhone ← Teams ← <strong>إلغاء تحميل التطبيق (Offload App)</strong> ثم أعد تثبيته، وامسح سجل Safari من الإعدادات.</li>
                <li><strong>للأندرويد (Android):</strong> الإعدادات ← التطبيقات ← Microsoft Teams ← مساحة التخزين ← <strong>مسح ذاكرة التخزين المؤقت (Clear Cache)</strong> ثم <strong>مسح البيانات (Clear Data)</strong>، ثم أعد تشغيل الجوال.</li>
               </ul>`
      },
      {
        title: "الدخول السريع عبر متصفح الجوال (حل بديل مضمون)",
        body: `<p>إذا استمر تعليق التطبيق وقت الحصة، يمكنك الدخول فوراً دون التطبيق:</p>
               <ol>
                <li>افتح متصفح Chrome أو Safari في وضع التصفح الخفي.</li>
                <li>انتقل إلى موقع تيمز مباشرة أو منصة مدرستي وفعّل خيار <strong>«الموقع الإلكتروني المخصص لسطح المكتب» (Desktop Site)</strong> من قائمة المتصفح.</li>
               </ol>`,
        link: {
          label: "فتح تيمز عبر المتصفح",
          url: "https://teams.microsoft.com"
        },
        isFinal: true
      }
    ]
  }
];

const state = {
  view: "home", // 'home' | 'wizard' | 'outcome'
  problemIndex: 0,
  stepIndex: 0,
  outcomeType: "success" // 'success' | 'escalate'
};

const els = {
  body: document.body,
  viewHome: document.getElementById("view-home"),
  viewWizard: document.getElementById("view-wizard"),
  viewOutcome: document.getElementById("view-outcome"),
  problemsGrid: document.getElementById("problems-grid"),
  wizardTitle: document.getElementById("wizard-problem-title"),
  stepCounter: document.getElementById("step-counter"),
  progressTrack: document.querySelector(".progress-track"),
  progressFill: document.getElementById("progress-fill"),
  stepPill: document.getElementById("step-pill"),
  stepTitle: document.getElementById("step-title"),
  stepBody: document.getElementById("step-body"),
  stepExtra: document.getElementById("step-extra"),
  bottomBar: document.getElementById("wizard-bottom-bar"),
  btnBackHome: document.getElementById("btn-back-home"),
  btnPrevStep: document.getElementById("btn-prev-step"),
  btnNextStep: document.getElementById("btn-next-step"),
  nextBtnLabel: document.getElementById("next-btn-label"),
  outcomeCard: document.getElementById("outcome-card"),
  liveAnnouncer: document.getElementById("live-announcer")
};

function navigateWithTransition(updateDOM, direction = "forward") {
  if (!document.startViewTransition) {
    updateDOM();
    return;
  }
  document.startViewTransition({
    update: updateDOM,
    types: [direction]
  });
}

function announce(message) {
  els.liveAnnouncer.textContent = "";
  window.requestAnimationFrame(() => {
    els.liveAnnouncer.textContent = message;
  });
}

function renderHomeCards() {
  const fragment = document.createDocumentFragment();
  PROBLEMS.forEach((problem, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "problem-card";
    btn.dataset.accent = problem.accent || "teal";
    btn.innerHTML = `
      <span class="problem-icon">${problem.icon}</span>
      <span class="problem-card-text">
        <span class="problem-card-title">${problem.title}</span>
        <span class="problem-card-desc">${problem.desc}</span>
      </span>
      <svg class="problem-arrow" aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
      </svg>
    `;
    btn.addEventListener("click", () => openProblem(idx));
    fragment.appendChild(btn);
  });
  els.problemsGrid.appendChild(fragment);
}

function getYouTubeId(url) {
  const match = url.match(/(?:watch\?v=|shorts\/)([A-Za-z0-9_-]{6,})/);
  return match ? match[1] : null;
}

function renderCurrentView() {
  els.viewHome.hidden = state.view !== "home";
  els.viewWizard.hidden = state.view !== "wizard";
  els.viewOutcome.hidden = state.view !== "outcome";
  els.bottomBar.hidden = state.view !== "wizard";
  els.body.classList.toggle("wizard-active", state.view === "wizard");

  if (state.view === "home") {
    document.title = "بوابة الدعم الفني لمنصة مدرستي | مجمع الثقافة التعليمي";
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  if (state.view === "wizard") {
    const problem = PROBLEMS[state.problemIndex];
    const total = problem.steps.length;
    const step = problem.steps[state.stepIndex];
    const currentNum = state.stepIndex + 1;

    document.title = `${problem.title} (${currentNum}/${total}) | مجمع الثقافة التعليمي`;
    els.wizardTitle.textContent = problem.title;
    els.stepCounter.textContent = `الخطوة ${currentNum} من ${total}`;
    els.progressTrack.setAttribute("aria-valuemax", String(total));
    els.progressTrack.setAttribute("aria-valuenow", String(currentNum));
    els.progressFill.style.inlineSize = `${(currentNum / total) * 100}%`;

    els.stepPill.textContent = `الخطوة ${currentNum}`;
    els.stepTitle.textContent = step.title;
    els.stepBody.innerHTML = step.body;
    els.stepExtra.innerHTML = "";

    if (step.tip) {
      const tipEl = document.createElement("div");
      tipEl.className = "tip-box";
      tipEl.innerHTML = `<strong>ملاحظة:</strong> ${step.tip}`;
      els.stepExtra.appendChild(tipEl);
    }

    if (step.link) {
      const linkEl = document.createElement("a");
      linkEl.className = "action-link-btn";
      linkEl.href = step.link.url;
      linkEl.target = "_blank";
      linkEl.rel = "noopener noreferrer";
      linkEl.innerHTML = `<span>${step.link.label}</span><svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`;
      els.stepExtra.appendChild(linkEl);
    }

    if (step.video) {
      const vidId = getYouTubeId(step.video.url);
      const vidEl = document.createElement("div");
      vidEl.className = "video-embed-card";
      if (vidId) {
        const thumbUrl = `https://i.ytimg.com/vi/${vidId}/hqdefault.jpg`;
        const embedUrl = `https://www.youtube.com/embed/${vidId}?autoplay=1&rel=0`;
        vidEl.innerHTML = `
          <div class="video-embed-header">
            <div class="video-embed-title">
              <span class="video-badge">فيديو</span>
              <span>${step.video.title}</span>
            </div>
            <a class="video-external-link" href="${step.video.url}" target="_blank" rel="noopener noreferrer">فتح في يوتيوب</a>
          </div>
          <div class="video-player-slot">
            <button type="button" class="video-facade-btn" aria-label="تشغيل ${step.video.title}">
              <img class="video-facade-thumb" src="${thumbUrl}" alt="${step.video.title}" width="480" height="360" loading="lazy">
              <span class="video-play-overlay" aria-hidden="true">
                <span class="video-play-circle">
                  <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor"><polygon points="8 5 19 12 8 19 8 5"></polygon></svg>
                </span>
              </span>
            </button>
          </div>
        `;
        const facadeBtn = vidEl.querySelector(".video-facade-btn");
        const slot = vidEl.querySelector(".video-player-slot");
        facadeBtn.addEventListener("click", () => {
          slot.innerHTML = `
            <iframe
              class="video-embed-frame"
              src="${embedUrl}"
              title="${step.video.title}"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          `;
        });
      }
      els.stepExtra.appendChild(vidEl);
    }

    if (step.isFinal) {
      const resolveBox = document.createElement("div");
      resolveBox.className = "resolve-actions";
      resolveBox.innerHTML = `
        <button type="button" class="btn-success" id="btn-solved">نعم، تم حل المشكلة</button>
        <button type="button" class="btn-escalate" id="btn-unsolved">لم تُحل المشكلة</button>
      `;
      els.stepExtra.appendChild(resolveBox);
      resolveBox.querySelector("#btn-solved").addEventListener("click", () => showOutcome("success"));
      resolveBox.querySelector("#btn-unsolved").addEventListener("click", () => showOutcome("escalate"));
    }

    els.btnPrevStep.setAttribute("aria-disabled", String(state.stepIndex === 0));
    els.btnNextStep.hidden = Boolean(step.isFinal);
    els.nextBtnLabel.textContent = currentNum === total - 1 ? "الخطوة الأخيرة" : "التالي";

    announce(`الخطوة ${currentNum} من ${total}: ${step.title}`);
    window.scrollTo({ top: 0, behavior: "instant" });
    return;
  }

  if (state.view === "outcome") {
    const isSuccess = state.outcomeType === "success";
    document.title = isSuccess
      ? "تم حل المشكلة | مجمع الثقافة التعليمي"
      : "التواصل مع الدعم | مجمع الثقافة التعليمي";

    if (isSuccess) {
      els.outcomeCard.innerHTML = `
        <div class="outcome-icon is-success" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <h2 id="outcome-title">الحمد لله، تم حل المشكلة بنجاح!</h2>
        <p>نسعد بخدمتكم في <strong>مجمع الثقافة التعليمي</strong>، ونتمنى لأبنائنا الطلاب كل التوفيق في حصصهم الدراسية.</p>
        <button type="button" class="btn-primary" id="btn-outcome-home">العودة لاختيار مشكلة أخرى</button>
      `;
    } else {
      els.outcomeCard.innerHTML = `
        <div class="outcome-icon is-escalate" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
        </div>
        <h2 id="outcome-title">بعد استنفاد جميع الحلول السابقة</h2>
        <p>يمكنكم الآن التواصل مع إدارة <strong>مجمع الثقافة التعليمي</strong> أو الدعم الموحد للوزارة على الرقم <a href="tel:920003170" dir="ltr"><strong>920003170</strong></a>.</p>
        <div class="outcome-checklist">
          <strong>يرجى تجهيز البيانات التالية قبل إرسال الرسالة للمدرسة لسرعة المعالجة:</strong>
          <ul>
            <li>اسم الطالب رباعياً مع الصف الدراسي.</li>
            <li>رقم الهوية الوطنية أو الإقامة.</li>
            <li>البريد الإلكتروني التعليمي الظاهر في توكلنا.</li>
            <li>لقطة شاشة (صورة) واضحة لرسالة الخطأ التي تظهر لك.</li>
          </ul>
        </div>
        <button type="button" class="btn-primary" id="btn-outcome-home">العودة للرئيسية</button>
      `;
    }

    els.outcomeCard.querySelector("#btn-outcome-home").addEventListener("click", goHome);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function openProblem(index) {
  navigateWithTransition(() => {
    state.view = "wizard";
    state.problemIndex = index;
    state.stepIndex = 0;
    renderCurrentView();
  }, "forward");
}

function goHome() {
  navigateWithTransition(() => {
    state.view = "home";
    renderCurrentView();
  }, "backward");
}

function nextStep() {
  const total = PROBLEMS[state.problemIndex].steps.length;
  if (state.stepIndex < total - 1) {
    navigateWithTransition(() => {
      state.stepIndex += 1;
      renderCurrentView();
    }, "forward");
  }
}

function prevStep() {
  if (state.stepIndex === 0) return;
  navigateWithTransition(() => {
    state.stepIndex -= 1;
    renderCurrentView();
  }, "backward");
}

function showOutcome(type) {
  navigateWithTransition(() => {
    state.view = "outcome";
    state.outcomeType = type;
    renderCurrentView();
  }, "forward");
}

els.btnBackHome.addEventListener("click", goHome);
els.btnNextStep.addEventListener("click", nextStep);
els.btnPrevStep.addEventListener("click", prevStep);

function syncTimeBasedTheme() {
  const hour = new Date().getHours();
  document.documentElement.dataset.theme = hour >= 6 && hour < 18 ? "light" : "dark";
}

syncTimeBasedTheme();
window.setInterval(syncTimeBasedTheme, 60000);

renderHomeCards();
renderCurrentView();
