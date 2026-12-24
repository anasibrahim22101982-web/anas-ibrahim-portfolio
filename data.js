/**
 * ============================================================================
 * ملف بيانات البورتفوليو | Portfolio Data Configuration (التصميم التاني)
 * ============================================================================
 * عدّل بياناتك هنا فقط (الاسم، المدرسة، اللغات، مجالات الدراسة، المشاريع،
 * الإنجازات، وسائل التواصل)، وسيتم تحديث الموقع بالكامل بالعربية والإنجليزية.
 *
 * Edit only this file to personalize your entire bilingual portfolio.
 * Replace image files inside ./assets/ or update their paths below.
 */

window.PORTFOLIO_DATA = {
  // اللغة الافتراضية عند فتح الموقع لأول مرة ("ar" أو "en")
  defaultLang: "ar",

  // بيانات الهوية الأساسية المشتركة
  profile: {
    initials: { ar: "أ.إ", en: "AI" },
    portrait: "./assets/anas_portrait.jpg",
    email: "anasibrahim22101982@gmail.com",
    location: { ar: "الجيزة، مصر", en: "Giza, Egypt" },
    classYear: "2029",
    // روابط التواصل الاجتماعي (تظهر مع أيقونة كل تطبيق)
    socials: [
      {
        id: "facebook",
        label: "Facebook",
        handle: "Anas Ibrahim",
        url: "https://www.facebook.com/share/1JJWv8f7HW/",
      },
      {
        id: "instagram",
        label: "Instagram",
        handle: "@anas_7_ibrahim",
        url: "https://www.instagram.com/anas_7_ibrahim?cnvx=bTYybWh3azUxNXUw",
      },
      {
        id: "x",
        label: "Twitter / X",
        handle: "@anasibrahi44335",
        url: "https://x.com/anasibrahi44335",
      },
      {
        id: "tiktok",
        label: "TikTok",
        handle: "@anas_7_ibrahim",
        url: "https://www.tiktok.com/@anas_7_ibrahim",
      },
      {
        id: "snapchat",
        label: "Snapchat",
        handle: "anas-r77",
        url: "https://www.snapchat.com/add/anas-r77?share_id=97xPcC35Ro0&locale=en-US",
      },
      {
        id: "threads",
        label: "Threads",
        handle: "@anas_7_ibrahim",
        url: "https://www.threads.com/@anas_7_ibrahim",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        handle: "Anas Ibrahim",
        url: "https://www.linkedin.com/in/anas-ibrahim-905120416?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      },
    ],
  },

  // نصوص الواجهة الكاملة باللغة العربية (RTL)
  ar: {
    meta: {
      title: "أنس إبراهيم — التصميم التاني | بورتفوليو طالب ثانوي ومهتم بالبرمجة",
      description:
        "الملف الشخصي والأكاديمي لأنس إبراهيم (Anas Ibrahim)، طالب بالصف الأول الثانوي بمدرسة EGLS في الجيزة — مهتم ويدرس تطوير الويب والهكر الأخلاقي والذكاء الاصطناعي.",
    },
    nav: {
      brand: "أنس إبراهيم",
      about: "عنّي",
      languages: "اللغات",
      projects: "المشاريع",
      achievements: "الإنجازات",
      activities: "الأنشطة",
      contact: "تواصل معي",
      langToggle: "EN",
      langToggleLabel: "Switch to English",
      menuOpen: "فتح القائمة",
      menuClose: "إغلاق القائمة",
    },
    hero: {
      kicker: "الصف الأول الثانوي · مدرسة EGLS · الجيزة",
      headlineLine1: "أنس إبراهيم،",
      headlineLine2: "بين الدراسة وشغف البرمجة.",
      summary:
        "طالب بالصف الأول الثانوي في مدرسة EGLS من الجيزة. بجانب دراستي المدرسية، أدرس وأستكشف عالم البرمجة في ثلاثة مسارات رئيسية: تطوير الويب، الهكر الأخلاقي، والذكاء الاصطناعي — وأوثّق هنا تعلّمي ومشاريعي خطوة بخطوة.",
      primaryCta: "استعرض المشاريع",
      secondaryCta: "تواصل معي",
      printCta: "طباعة / حفظ PDF",
      portraitCaption: "أنس إبراهيم — الجيزة، 2026",
      scrollHint: "اكتشف المزيد",
    },
    stats: [
      { value: "03", label: "لغات (عربي · إنجليزي · ألماني)" },
      { value: "03", label: "مسارات برمجة قيد الدراسة" },
      { value: "10", label: "الصف الدراسي (أولى ثانوي)" },
      { value: "2029", label: "سنة التخرّج المتوقعة" },
    ],
    about: {
      index: "01",
      title: "نبذة عنّي",
      lead: "أجمع بين التفوّق في دراستي المدرسية وبناء أساس قوي في البرمجة والأمن السيبراني والذكاء الاصطناعي.",
      paragraphs: [
        "أنا أنس إبراهيم من الجيزة، أدرس حاليًا في الصف الأول الثانوي بمدرسة EGLS. أستمتع بالتعلّم العملي وفهم كيف تعمل التقنية من الداخل، وأحوّل ما أتعلّمه إلى مشاريع وتجارب رقمية أوثّقها في هذا البورتفوليو.",
        "بجانب دراستي المدرسية، أخصّص وقتًا لتعلّم البرمجة بشكل مستمر: تطوير مواقع الويب، فهم أساسيات الهكر الأخلاقي وحماية الأنظمة، واستكشاف تطبيقات الذكاء الاصطناعي وكيفية توظيفها لبناء حلول مفيدة.",
      ],
      focusTitle: "مجالات البرمجة التي أدرسها وأهتم بها",
      focusAreas: [
        {
          id: "web",
          accent: "cyan",
          title: "تطوير الويب",
          tag: "Web Development",
          description:
            "بناء صفحات ومواقع متجاوبة باستخدام HTML وCSS وJavaScript مع الاهتمام بالتصميم الواضح وتجربة المستخدم.",
        },
        {
          id: "security",
          accent: "emerald",
          title: "الهكر الأخلاقي",
          tag: "Ethical Hacking",
          description:
            "تعلّم أساسيات الأمن السيبراني، فهم الثغرات الشائعة، وكيفية حماية الأنظمة والتطبيقات بطرق مسؤولة وأخلاقية.",
        },
        {
          id: "ai",
          accent: "blue",
          title: "الذكاء الاصطناعي",
          tag: "Artificial Intelligence",
          description:
            "استكشاف مفاهيم الذكاء الاصطناعي وتعلّم الآلة وتجربة الأدوات الذكية لتطوير أفكار ومشاريع مستقبلية.",
        },
      ],
      factsTitle: "ملف أكاديمي سريع",
      facts: [
        { key: "الاسم", value: "أنس إبراهيم (Anas Ibrahim)" },
        { key: "المدرسة", value: "مدرسة EGLS" },
        { key: "المرحلة", value: "الصف الأول الثانوي (دفعة 2029)" },
        { key: "مجالات الدراسة والاهتمام", value: "تطوير الويب · الهكر الأخلاقي · الذكاء الاصطناعي" },
        { key: "المدينة", value: "الجيزة، مصر" },
        { key: "اللغات", value: "العربية، الإنجليزية، الألمانية" },
        { key: "البريد الإلكتروني", value: "anasibrahim22101982@gmail.com" },
      ],
    },
    languages: {
      index: "02",
      title: "اللغات",
      subtitle: "اللغات التي أتحدثها وأدرسها في مساري الدراسي والتقني.",
      items: [
        {
          code: "AR",
          name: "العربية",
          nativeName: "اللغة العربية",
          accent: "cyan",
          note: "اللغة الأم",
          detail: "القراءة والكتابة والتواصل اليومي والأكاديمي بطلاقة تامة.",
        },
        {
          code: "EN",
          name: "الإنجليزية",
          nativeName: "English",
          accent: "blue",
          note: "اللغة الثانية",
          detail: "أساسية في دراستي بمدرسة EGLS وفي تعلّم البرمجة ومصادر التكنولوجيا.",
        },
        {
          code: "DE",
          name: "الألمانية",
          nativeName: "Deutsch",
          accent: "emerald",
          note: "لغة إضافية",
          detail: "دراسة وتطوير مستمر لتوسيع مهارات التواصل والمعرفة.",
        },
      ],
    },
    projects: {
      index: "03",
      title: "الأعمال والمشاريع",
      subtitle: "مشاريع تجريبية مقترحة توضّح شكل العرض — يمكنك استبدالها بمشاريعك الحقيقية من ملف data.js.",
      allFilter: "الكل",
      categories: {
        science: "علوم وهندسة",
        code: "تقنية وتطوير",
        editorial: "كتابة وإعلام",
      },
      viewDetails: "عرض التفاصيل",
      closeModal: "إغلاق",
      modalLabels: {
        role: "الدور",
        year: "السنة",
        tools: "الأدوات والتقنيات",
        highlights: "أبرز النتائج",
        links: "روابط المشروع",
      },
      items: [
        {
          id: "solar-tracker",
          number: "01",
          category: "science",
          title: "متتبع الطاقة الشمسية ثنائي المحور",
          year: "2026",
          role: "مصمم النظام وباحث رئيسي",
          excerpt:
            "نموذج أولي منخفض التكلفة يوجّه الألواح الشمسية تلقائيًا نحو زاوية الضوء الأعلى لرفع الكفاءة اليومية في المناطق المشمسة.",
          description:
            "بدأ المشروع كسؤال بسيط في حصة الفيزياء: كم من الطاقة نفقدها يوميًا بسبب ثبات الألواح الشمسية؟ قمت بتصميم هيكل خفيف من الألومنيوم مع حساسات ضوئية ومتحكم Arduino لضبط الميل الأفقي والرأسي تلقائيًا. أظهرت التجارب الميدانية تحسّنًا ملحوظًا مقارنة بالألواح الثابتة مع تكلفة مواد تناسب بيئة المدرسة.",
          image: "./assets/project_solar_blueprint.svg",
          imageAlt: "مخطط هندسي توضيحي لمتتبع طاقة شمسية ثنائي المحور",
          tools: ["Arduino", "C++", "LDR Sensors", "النمذجة الهندسية"],
          highlights: [
            "زيادة متوسط الطاقة المُلتقَطة بنسبة 28% خلال تجربة لمدة 5 أيام.",
            "تخفيض تكلفة التصنيع باستخدام قطع متوفرة محليًا.",
            "مشروع قابل للتطوير والمشاركة في معارض العلوم المدرسية.",
          ],
          links: [
            { label: "ملخص البحث", url: "#contact" },
            { label: "تواصل للاستفسار", url: "#contact" },
          ],
        },
        {
          id: "miqyas-planner",
          number: "02",
          category: "code",
          title: "مِقياس — منظّم مذاكرة للثانوية",
          year: "2026",
          role: "مطوّر واجهة أمامية ومصمم",
          excerpt:
            "تطبيق ويب خفيف يساعد طلاب الثانوية على تقسيم المنهج إلى جلسات مراجعة مركّزة ومتابعة التقدم الأسبوعي بدون تشتيت.",
          description:
            "لاحظت أن معظم تطبيقات الإنتاجية مزدحمة بالمزايا التي تربك الطالب قبل الامتحانات. بنيت «مِقياس» بواجهات هادئة وتخزين محلي في المتصفح ليعمل دون إنترنت، ويدعم اللغة العربية بالكامل مع مؤقت بومودورو وجدول للمراجعة المتباعدة.",
          image: "./assets/project_study_app.jpg",
          imageAlt: "حاسوب محمول يعرض واجهة تطبيق مذاكرة داكنة على مكتب خشبي",
          tools: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
          highlights: [
            "واجهة بسيطة ومريحة تساعد على التركيز أثناء المذاكرة.",
            "يدعم العمل دون اتصال مع حفظ تلقائي للجدول الدراسي.",
            "سرعة تحميل عالية وتوافق كامل مع الهواتف المحمولة.",
          ],
          links: [
            { label: "معاينة المشروع", url: "#contact" },
          ],
        },
        {
          id: "ofoq-journal",
          number: "03",
          category: "editorial",
          title: "مجلة أُفق المدرسية",
          year: "2026",
          role: "مؤسس ورئيس تحرير",
          excerpt:
            "نشرة ثقافية وعلمية يكتبها الطلاب، تجمع بين المقالات العلمية المبسّطة، القراءات الأدبية، وتجارب طلاب المدرسة.",
          description:
            "أطلقت «أُفق» لتوفير مساحة هادئة يعبّر فيها طلاب المدرسة عن أفكارهم وأبحاثهم خارج إطار الامتحانات. تولّيت تنسيق فريق التحرير، مراجعة النصوص العربية والإنجليزية، والإشراف على الإخراج البسيط للأعداد الأولى.",
          image: "./assets/project_journalism.jpg",
          imageAlt: "صفحات مجلة مطبوعة أنيقة بجانب نظارة وقلم على قماش داكن",
          tools: ["التحرير الصحفي", "البحث العلمي", "التنسيق الطباعي", "إدارة الفرق"],
          highlights: [
            "تنظيم مشاركات الطلاب وتنسيق المقالات في إصدار رقمي ومطبوع.",
            "تشجيع القراءة والكتابة باللغتين العربية والإنجليزية.",
            "توثيق الأنشطة والأفكار الطلابية طوال العام الدراسي.",
          ],
          links: [
            { label: "اطلب نسخة PDF", url: "#contact" },
          ],
        },
        {
          id: "mini-rover",
          number: "04",
          category: "science",
          title: "روبوت الاستكشاف المصغّر",
          year: "2025",
          role: "عضو فريق الميكانيكا والبرمجة",
          excerpt:
            "عربة روبوتية تعليمية صغيرة مزوّدة بحساسات بصرية لتجنب العوائق ورسم مسار حركة آمن في المساحات الضيقة.",
          description:
            "ضمن فريق طلابي للمشاركة في تحدي الروبوتات المدرسي، شاركت في تجميع الهيكل المعدني وتنظيم الأسلاك وتطوير خوارزمية تفادي العوائق الأساسية. علّمتني التجربة أهمية العمل الجماعي والاختبار المتكرر قبل يوم العرض.",
          image: "./assets/project_robotics.jpg",
          imageAlt: "نموذج روبوت استكشاف مصغر بهيكل معدني داكن وأسلاك نحاسية",
          tools: ["Robotics", "Ultrasonic & IR", "Microcontrollers", "عمل جماعي"],
          highlights: [
            "اجتياز مسار العوائق الكامل بنجاح في التجارب العملية.",
            "توثيق مخطط الأسلاك لتسهيل التطوير المستقبلي.",
            "تطوير مهارات العمل الجماعي وحل المشكلات.",
          ],
          links: [
            { label: "تقرير الفريق", url: "#contact" },
          ],
        },
      ],
    },
    achievements: {
      index: "04",
      title: "الإنجازات والتكريمات",
      subtitle: "مساحة لتوثيق شهاداتك ومسابقاتك — النماذج التالية قابلة للتعديل من ملف data.js.",
      items: [
        {
          year: "2026",
          title: "شهادة تفوّق دراسي",
          org: "مدرسة EGLS · الجيزة",
          detail: "تكريم للتفوق في المواد العلمية واللغة الإنجليزية خلال المرحلة الإعدادية / بداية الثانوي.",
        },
        {
          year: "2026",
          title: "مشاركة في معرض العلوم المدرسي",
          org: "نادي العلوم والأنشطة الطلابية",
          detail: "عرض نموذج عملي في مجال الطاقة المتجددة أو الإلكترونيات المبسّطة.",
        },
        {
          year: "2025",
          title: "مسار تعلّم البرمجة والأمن السيبراني والذكاء الاصطناعي",
          org: "تعلّم ذاتي بجانب الدراسة المدرسية",
          detail: "التأسيس في تطوير الويب (HTML, CSS, JavaScript)، مبادئ الهكر الأخلاقي، ومفاهيم الذكاء الاصطناعي.",
        },
      ],
    },
    activities: {
      index: "05",
      title: "الأنشطة والاهتمامات",
      subtitle: "مسارات التعلّم والأنشطة التي أعمل عليها داخل المدرسة وخارجها.",
      items: [
        {
          period: "2025 — الآن",
          role: "تعلّم ذاتي وتطبيق عملي",
          place: "تطوير الويب والبرمجة",
          summary: "تعلّم وبناء مواقع وصفحات ويب تفاعلية حديثة مع الاهتمام بالتصميم البسيط والمنظّم.",
        },
        {
          period: "2025 — الآن",
          role: "استكشاف وأبحاث",
          place: "الهكر الأخلاقي والأمن السيبراني",
          summary: "دراسة أساسيات حماية الشبكات والأنظمة وفهم التفكير الأمني بشكل أخلاقي ومسؤول.",
        },
        {
          period: "2025 — الآن",
          role: "اهتمام ودراسة مستمرة",
          place: "الذكاء الاصطناعي",
          summary: "متابعة تطورات الذكاء الاصطناعي وتجربة أدواته لفهم كيف يمكن توظيفها في مشاريع عملية.",
        },
      ],
    },
    skills: {
      index: "06",
      title: "المهارات والأدوات",
      groups: [
        {
          heading: "تطوير الويب والبرمجة",
          items: ["HTML5 / CSS3", "JavaScript", "Git & GitHub", "أساسيات التفكير البرمجي"],
        },
        {
          heading: "الأمن السيبراني والذكاء الاصطناعي",
          items: ["مبادئ الهكر الأخلاقي", "الوعي بأمن الشبكات والويب", "مفاهيم الذكاء الاصطناعي", "البحث وحل المشكلات"],
        },
        {
          heading: "الدراسة واللغات",
          items: ["العربية (لغة أم)", "الإنجليزية (مدرسة EGLS)", "الألمانية", "إدارة الوقت والتعلّم الذاتي"],
        },
      ],
    },
    contact: {
      index: "07",
      title: "لنتواصل.",
      lead: "أرحب بالتواصل والتعاون في مشاريع البرمجة والويب والأفكار الطلابية أو تبادل المعرفة.",
      emailLabel: "البريد الإلكتروني",
      copyBtn: "نسخ",
      copiedBtn: "تم النسخ",
      socialsLabel: "حساباتي على منصات التواصل",
      form: {
        nameLabel: "الاسم",
        namePlaceholder: "اكتب اسمك الكامل",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "name@example.com",
        messageLabel: "الرسالة",
        messagePlaceholder: "اكتب تفاصيل رسالتك أو فرصة التعاون...",
        submitBtn: "إرسال عبر البريد",
        successMsg: "تم تجهيز رسالتك وفتح تطبيق البريد. شكرًا لتواصلك!",
        validationMsg: "من فضلك أدخل الاسم وبريدًا إلكترونيًا صحيحًا ونص الرسالة.",
      },
    },
    footer: {
      note: "التصميم التاني · قابل للتخصيص بسهولة من ملف data.js",
      rights: "جميع الحقوق محفوظة",
      backToTop: "العودة للأعلى",
    },
  },

  // Full English UI Copy (LTR)
  en: {
    meta: {
      title: "Anas Ibrahim — Design 2 | Student Portfolio & Tech Learner",
      description:
        "Personal and academic portfolio of Anas Ibrahim, a Grade 10 student at EGLS in Giza, Egypt — studying web development, ethical hacking, and artificial intelligence.",
    },
    nav: {
      brand: "Anas Ibrahim",
      about: "About",
      languages: "Languages",
      projects: "Projects",
      achievements: "Honors",
      activities: "Activities",
      contact: "Contact",
      langToggle: "عربي",
      langToggleLabel: "التبديل إلى العربية",
      menuOpen: "Open menu",
      menuClose: "Close menu",
    },
    hero: {
      kicker: "Grade 10 · EGLS · Giza",
      headlineLine1: "Anas Ibrahim,",
      headlineLine2: "driven by school & code.",
      summary:
        "I'm a Grade 10 student at EGLS in Giza, Egypt. Alongside my school studies, I'm actively studying and exploring programming across three core tracks: Web Development, Ethical Hacking, and Artificial Intelligence.",
      primaryCta: "Explore Projects",
      secondaryCta: "Get in Touch",
      printCta: "Print / Save PDF",
      portraitCaption: "Anas Ibrahim — Giza, 2026",
      scrollHint: "Scroll to explore",
    },
    stats: [
      { value: "03", label: "Languages (AR · EN · DE)" },
      { value: "03", label: "Tech Tracks in Progress" },
      { value: "10", label: "Current Grade" },
      { value: "2029", label: "Expected Graduation" },
    ],
    about: {
      index: "01",
      title: "About Me",
      lead: "Balancing high school academics with a focused curiosity for programming, cybersecurity, and artificial intelligence.",
      paragraphs: [
        "I'm Anas Ibrahim from Giza, currently studying in Grade 10 at EGLS. I enjoy hands-on learning, understanding how technology works beneath the surface, and turning ideas into tangible digital projects.",
        "Alongside my school coursework, I dedicate time to studying programming — specifically web development, ethical hacking fundamentals, and artificial intelligence — documenting my growth right here.",
      ],
      focusTitle: "Programming Fields I Study & Explore",
      focusAreas: [
        {
          id: "web",
          accent: "cyan",
          title: "Web Development",
          tag: "Frontend & Web",
          description:
            "Building clean, responsive websites with HTML, CSS, and JavaScript with a focus on usability and structure.",
        },
        {
          id: "security",
          accent: "emerald",
          title: "Ethical Hacking",
          tag: "Cybersecurity",
          description:
            "Studying cybersecurity fundamentals, common vulnerabilities, and how to defend systems responsibly.",
        },
        {
          id: "ai",
          accent: "blue",
          title: "Artificial Intelligence",
          tag: "AI & Future Tech",
          description:
            "Exploring core AI concepts and modern intelligent tools to build useful, forward-looking projects.",
        },
      ],
      factsTitle: "Academic Snapshot",
      facts: [
        { key: "Name", value: "Anas Ibrahim (أنس إبراهيم)" },
        { key: "School", value: "EGLS" },
        { key: "Grade", value: "Grade 10 — First Year Secondary (Class of 2029)" },
        { key: "Tech Focus", value: "Web Development · Ethical Hacking · AI" },
        { key: "Location", value: "Giza, Egypt" },
        { key: "Languages", value: "Arabic, English, German" },
        { key: "Email", value: "anasibrahim22101982@gmail.com" },
      ],
    },
    languages: {
      index: "02",
      title: "Languages",
      subtitle: "The languages I speak and study across academics and technology.",
      items: [
        {
          code: "AR",
          name: "Arabic",
          nativeName: "العربية",
          accent: "cyan",
          note: "Native Language",
          detail: "Fluent in speaking, reading, and academic writing.",
        },
        {
          code: "EN",
          name: "English",
          nativeName: "English",
          accent: "blue",
          note: "Second Language",
          detail: "Essential to my studies at EGLS, programming docs, and global tech resources.",
        },
        {
          code: "DE",
          name: "German",
          nativeName: "Deutsch",
          accent: "emerald",
          note: "Additional Language",
          detail: "Actively studying to broaden communication and academic opportunities.",
        },
      ],
    },
    projects: {
      index: "03",
      title: "Selected Work",
      subtitle: "Sample project entries showing the layout — swap them anytime with your own inside data.js.",
      allFilter: "All",
      categories: {
        science: "Science & Robotics",
        code: "Web & Code",
        editorial: "Writing & Media",
      },
      viewDetails: "View details",
      closeModal: "Close",
      modalLabels: {
        role: "Role",
        year: "Year",
        tools: "Tools & Disciplines",
        highlights: "Key Outcomes",
        links: "Project Links",
      },
      items: [
        {
          id: "solar-tracker",
          number: "01",
          category: "science",
          title: "Dual-Axis Solar Tracker",
          year: "2026",
          role: "System Designer & Lead Researcher",
          excerpt:
            "A low-cost prototype that automatically angles solar panels toward peak sunlight to boost daily efficiency in sunny climates.",
          description:
            "Started from a simple classroom question: how much energy is wasted by fixed panels throughout the day? I built a lightweight aluminum frame powered by LDR sensors and an Arduino controller to track both horizontal and vertical light angles. Field testing showed measurable gains while staying within a student lab budget.",
          image: "./assets/project_solar_blueprint.svg",
          imageAlt: "Technical schematic diagram of a dual-axis solar tracker geometry",
          tools: ["Arduino", "C++", "LDR Sensors", "Prototyping"],
          highlights: [
            "Increased average captured energy by 28% across a 5-day outdoor test.",
            "Built entirely from locally sourced, affordable components.",
            "Ready to expand and present at future school science fairs.",
          ],
          links: [
            { label: "Request Summary", url: "#contact" },
          ],
        },
        {
          id: "miqyas-planner",
          number: "02",
          category: "code",
          title: "Miqyas — Study Session Planner",
          year: "2026",
          role: "Front-End Developer & Designer",
          excerpt:
            "A distraction-free web app helping high school students break syllabi into focused revision blocks and track weekly progress.",
          description:
            "Most productivity apps overwhelm students right before finals. I designed Miqyas with calm typography, offline-first LocalStorage persistence, full Arabic RTL support, a built-in Pomodoro timer, and spaced-repetition checklists.",
          image: "./assets/project_study_app.jpg",
          imageAlt: "Dark laptop running a minimal study planner interface on a wooden desk",
          tools: ["HTML5", "CSS3", "JavaScript", "LocalStorage"],
          highlights: [
            "Calm, focused interface designed to reduce study distractions.",
            "Works completely offline with automatic local schedule saving.",
            "Fast load times and fluid layout across phones and desktops.",
          ],
          links: [
            { label: "Live Demo Inquiry", url: "#contact" },
          ],
        },
        {
          id: "ofoq-journal",
          number: "03",
          category: "editorial",
          title: "Ofoq Student Journal",
          year: "2026",
          role: "Founder & Editor-in-Chief",
          excerpt:
            "A student-written publication blending accessible science essays, book reviews, and student reflections.",
          description:
            "I launched Ofoq to give peers a thoughtful space to share curiosity beyond exams. I coordinated our editorial workflow, edited Arabic and English submissions, and oversaw the clean layout across early issues.",
          image: "./assets/project_journalism.jpg",
          imageAlt: "Printed academic magazine pages beside glasses on dark linen",
          tools: ["Editorial Writing", "Science Communication", "Print Layout", "Leadership"],
          highlights: [
            "Organized student submissions into digital and print-ready issues.",
            "Encouraged bilingual writing in both Arabic and English.",
            "Documented school activities and creative ideas year-round.",
          ],
          links: [
            { label: "Request PDF Issue", url: "#contact" },
          ],
        },
        {
          id: "mini-rover",
          number: "04",
          category: "science",
          title: "Miniature Autonomous Rover",
          year: "2025",
          role: "Mechanics & Code Team Member",
          excerpt:
            "An educational rover equipped with optical and distance sensors to navigate obstacles safely through narrow test courses.",
          description:
            "Working inside a student team for a robotics challenge, I assembled the anodized chassis, managed clean wiring, and refined the obstacle-avoidance routine. The process sharpened my documentation and problem-solving habits.",
          image: "./assets/project_robotics.jpg",
          imageAlt: "Miniature matte black autonomous rover chassis",
          tools: ["Robotics", "Ultrasonic & IR", "Microcontrollers", "Teamwork"],
          highlights: [
            "Completed obstacle test runs reliably using distance sensors.",
            "Documented wiring layouts for future iterations.",
            "Strengthened teamwork and hands-on debugging skills.",
          ],
          links: [
            { label: "Team Report", url: "#contact" },
          ],
        },
      ],
    },
    achievements: {
      index: "04",
      title: "Honors & Recognition",
      subtitle: "A place for your certificates and competitions — editable inside data.js.",
      items: [
        {
          year: "2026",
          title: "Academic Excellence Recognition",
          org: "EGLS · Giza",
          detail: "Recognized for consistent effort across science and English coursework.",
        },
        {
          year: "2026",
          title: "School Science Fair Participation",
          org: "Student Science & Activities Club",
          detail: "Presented a hands-on prototype exploring renewable energy and electronics.",
        },
        {
          year: "2025",
          title: "Web, Cybersecurity & AI Self-Study Track",
          org: "Independent Learning Alongside School",
          detail: "Building foundations in HTML/CSS/JS web development, ethical hacking principles, and AI concepts.",
        },
      ],
    },
    activities: {
      index: "05",
      title: "Activities & Focus",
      subtitle: "Ongoing learning tracks and initiatives inside and outside school.",
      items: [
        {
          period: "2025 — Present",
          role: "Self-Learner & Builder",
          place: "Web Development",
          summary: "Building responsive pages and web interfaces with clean structure and modern styling.",
        },
        {
          period: "2025 — Present",
          role: "Explorer & Researcher",
          place: "Ethical Hacking & Security",
          summary: "Learning security fundamentals and defensive thinking ethically and responsibly.",
        },
        {
          period: "2025 — Present",
          role: "Continuous Study",
          place: "Artificial Intelligence",
          summary: "Following AI advances and experimenting with tools to support practical student projects.",
        },
      ],
    },
    skills: {
      index: "06",
      title: "Skills & Tools",
      groups: [
        {
          heading: "Web & Programming",
          items: ["HTML5 / CSS3", "JavaScript", "Git & GitHub", "Problem Solving"],
        },
        {
          heading: "Security & AI",
          items: ["Ethical Hacking Basics", "Web & Network Awareness", "AI Concepts & Tools", "Technical Research"],
        },
        {
          heading: "Academics & Languages",
          items: ["Arabic (Native)", "English (EGLS)", "German", "Self-Directed Learning"],
        },
      ],
    },
    contact: {
      index: "07",
      title: "Let's connect.",
      lead: "Open to collaborations on programming, web projects, student initiatives, and learning opportunities.",
      emailLabel: "Email Address",
      copyBtn: "Copy",
      copiedBtn: "Copied",
      socialsLabel: "Social Profiles",
      form: {
        nameLabel: "Name",
        namePlaceholder: "Your full name",
        emailLabel: "Email",
        emailPlaceholder: "name@example.com",
        messageLabel: "Message",
        messagePlaceholder: "Share a note about a project, collaboration, or question...",
        submitBtn: "Open Email Draft",
        successMsg: "Your email draft has been prepared. Thank you for reaching out!",
        validationMsg: "Please provide your name, a valid email address, and a message.",
      },
    },
    footer: {
      note: "Design 2 (التصميم التاني) · Easily editable inside data.js",
      rights: "All rights reserved",
      backToTop: "Back to top",
    },
  },
};
