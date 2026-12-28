// ===== 1) الوضع الليلي =====
const themeToggle = document.getElementById('theme-toggle');
const html = document.documentElement;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
  html.setAttribute('data-theme', 'dark');
  themeToggle.textContent = '☀️';
}

themeToggle.addEventListener('click', () => {
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  themeToggle.textContent = isDark ? '🌙' : '☀️';
  localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// ===== 2) تبديل اللغة (عربي / إنجليزي) =====
const langToggle = document.getElementById('lang-toggle');

const translations = {
  ar: {
    name: "محمد طلعت محمد أحمد",
    jobTitle: "IT Manager | Head of Information Technology",
    location: "القاهرة، مصر",
    emailBtn: "إيميل",
    contactBtn: "تواصل معي",
    summaryTitle: "نبذة مهنية",
    summaryText: "قائد تقنية معلومات بخبرة +10 سنوات في توجيه استراتيجية التقنية والبنية التحتية والأمن السيبراني وعمليات IT عبر قطاعات النفط والغاز، والأغذية والمشروبات، والاتصالات. سجل مثبت في بناء حوكمة IT وإدارة المخاطر، وإدارة الميزانيات بنسبة التزام +85%، وقيادة فرق IT متعددة التخصصات.",
    targetLabel: "الهدف الوظيفي:",
    targetText: "IT Manager / Head of IT — قيادة عمليات تقنية موثوقة وآمنة ومتوافقة مع الأعمال.",
    compTitle: "الكفاءات الأساسية",
    skillsTitle: "المهارات التقنية",
    expTitle: "الخبرات العملية",
    present: "الحاضر",
    rzDesc: "النفط والغاز / الأغذية والمشروبات | مصر والسعودية",
    rz1: "إنشاء وتنفيذ استراتيجية IT المؤسسية وإطار الحوكمة وبرنامج إدارة المخاطر.",
    rz2: "قيادة مبادرات الأمن السيبراني وتطوير السياسات وتقييم المخاطر وإدارة الثغرات.",
    rz3: "تحسين الميزانية السنوية لـ IT بنسبة التزام ≥ 85%.",
    rz4: "إدارة الموردين والأصول والتفاوض على SLA وعقود التراخيص.",
    escDesc: "الشركة المصرية السعودية | عن بُعد",
    esc1: "تصميم ونشر وصيانة بنية LAN/WAN بنسبة توفر 99.9%.",
    esc2: "تعزيز أمن الشبكة عبر الجدر النارية وVPN وأنظمة كشف التسلل.",
    esc3: "مراقبة الأداء وتحسينه وإدارة جميع أصول IT.",
    oppoDesc: "مصر والصين",
    oppo1: "إعداد ودعم LAN/WAN وتكوين وصيانة أجهزة وبرمجيات الشبكة.",
    oppo2: "دعم التواجد العالمي لـ OPPO في الصين والمغرب والجزائر وتايلاند وماليزيا وسنغافورة والإمارات ومصر.",
    projectsTitle: "المشاريع البارزة",
    proj1Title: "حوكمة IT وإدارة المخاطر",
    proj1Desc: "بناء إطار حوكمة كامل وبرنامج مخاطر من الصفر في RZ Holding وربط الإنفاق بالنتائج.",
    proj2Title: "بنية شبكة بتوفر 99.9%",
    proj2Desc: "تصميم LAN/WAN مع جدر نارية وVPN وكشف تسلل لشركة ESC.",
    proj3Title: "نظام D.B.S البنكي الآمن",
    proj3Desc: "مشروع تخرج بقاعدة بيانات بنكية آمنة بالكامل — تقدير ممتاز.",
    galleryTitle: "معرض الأعمال والبنية التحتية",
    testimonialsTitle: "آراء وتوصيات",
    test1: "قاد محمد تحولاً كاملاً في البنية التحتية والأمن السيبراني، ورفع كفاءة التشغيل بشكل ملحوظ.",
    test2: "دقة عالية في الالتزام بالميزانية وتنفيذ المشاريع في الوقت المحدد.",
    certsTitle: "الشهادات وروابط التوثيق",
    eduTitle: "التعليم",
    eduDegree: "بكالوريوس التجارة وإدارة الأعمال",
    eduUni: "جامعة حلوان، مصر",
    eduProj: "مشروع التخرج: D.B.S (Database System) — نظام قاعدة بيانات بنكية آمن. التقدير: ممتاز.",
    ghTitle: "إحصائيات GitHub",
    contactTitle: "تواصل معي",
    formName: "الاسم",
    formEmail: "البريد الإلكتروني",
    formMsg: "الرسالة",
    formSend: "إرسال"
  },
  en: {
    name: "Mohamed Talaat Mohamed Ahmed",
    jobTitle: "IT Manager | Head of Information Technology",
    location: "Cairo, Egypt",
    emailBtn: "Email",
    contactBtn: "Contact Me",
    summaryTitle: "Professional Summary",
    summaryText: "IT leader with 10+ years of experience directing technology strategy, infrastructure, cybersecurity, and IT operations across oil & gas, food & beverages, and telecommunications. Proven record in building IT governance and risk frameworks, managing budgets with 85%+ adherence, and leading cross-functional IT teams.",
    targetLabel: "Target Role:",
    targetText: "IT Manager / Head of IT — driving reliable, secure, and business-aligned technology operations.",
    compTitle: "Core Competencies",
    skillsTitle: "Technical Skills",
    expTitle: "Professional Experience",
    present: "Present",
    rzDesc: "Oil & Gas / Food & Beverages | Egypt & KSA",
    rz1: "Created and executed corporate IT strategy, governance framework, and risk management program.",
    rz2: "Directed cybersecurity initiatives across policy development, risk assessments, and vulnerability management.",
    rz3: "Optimized annual IT budget with ≥ 85% adherence.",
    rz4: "Administered vendor & asset management, SLA negotiation, and software licensing compliance.",
    escDesc: "Egyptian Saudi Company | Remote",
    esc1: "Designed, deployed, and maintained LAN/WAN infrastructure with 99.9% uptime.",
    esc2: "Strengthened network security with firewalls, VPNs, and intrusion detection systems.",
    esc3: "Monitored, evaluated, and optimized system performance; managed all IT assets.",
    oppoDesc: "Egypt & China",
    oppo1: "Configured and supported LANs/WANs and maintained network hardware & software.",
    oppo2: "Supported OPPO's global footprint across China, Morocco, Algeria, Thailand, Malaysia, Singapore, UAE, and Egypt.",
    projectsTitle: "Key Projects",
    proj1Title: "IT Governance & Risk Framework",
    proj1Desc: "Built corporate IT governance and risk program from the ground up at RZ Holding.",
    proj2Title: "99.9% Uptime Network",
    proj2Desc: "Designed LAN/WAN with firewalls, VPNs, and IDS for ESC.",
    proj3Title: "D.B.S Secure Banking DB",
    proj3Desc: "Graduation project — fully secured banking database system. Grade: Excellent.",
    galleryTitle: "Infrastructure & Works Showcase",
    testimonialsTitle: "Testimonials",
    test1: "Mohamed led a full transformation in infrastructure and cybersecurity, significantly boosting operational efficiency.",
    test2: "High accuracy in budget adherence and delivering projects on time.",
    certsTitle: "Certifications & Verification",
    eduTitle: "Education",
    eduDegree: "Bachelor in Commerce and Business Administration",
    eduUni: "Helwan University, Egypt",
    eduProj: "Project: D.B.S (Database System) — fully secured banking database system. Grade: Excellent.",
    ghTitle: "GitHub Stats",
    contactTitle: "Contact Me",
    formName: "Name",
    formEmail: "Email",
    formMsg: "Message",
    formSend: "Send"
  }
};

let currentLang = localStorage.getItem('lang') || 'ar';

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  langToggle.textContent = lang === 'ar' ? '🌐 EN' : '🌐 AR';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
  localStorage.setItem('lang', lang);
}

applyLanguage(currentLang);

langToggle.addEventListener('click', () => {
  applyLanguage(currentLang === 'ar' ? 'en' : 'ar');
});

// ===== 3) شريط تقدم القراءة =====
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = document.documentElement.scrollTop;
  const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  const scrolled = (scrollTop / height) * 100;
  progressBar.style.width = scrolled + '%';
});

// ===== 4) أنيميشن أشرطة المهارات =====
const bars = document.querySelectorAll('.progress-bar[data-width]');
const barObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width + '%';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
bars.forEach(bar => barObserver.observe(bar));

// ===== 5) ظهور الأقسام عند التمرير =====
const sections = document.querySelectorAll('.section, .hero');
sections.forEach(sec => {
  sec.style.opacity = '0';
  sec.style.transform = 'translateY(25px)';
  sec.style.transition = 'opacity .6s ease, transform .6s ease';
});

const sectionObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
sections.forEach(sec => sectionObserver.observe(sec));

// ===== 6) تأثير 3D خفيف مع حركة الماوس (روح للموقع) =====
document.querySelectorAll('.tilt').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===== 7) زر PDF =====
document.getElementById('download-pdf').addEventListener('click', () => {
  window.print();
});
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('details').forEach(d => d.open = true);
});

// ===== 8) جاليري / سلايدر بسهمين + تمرير تلقائي =====
const track = document.getElementById('carousel-track');
const prevBtn = document.getElementById('carousel-prev');
const nextBtn = document.getElementById('carousel-next');

if (track && prevBtn && nextBtn) {
  const getStep = () => {
    const slide = track.querySelector('.carousel-slide');
    return slide ? slide.offsetWidth + 16 : 300;
  };

  // في العربي RTL السهم الشمال معناه التالي، وفي الإنجليزي العكس
  const scrollDirection = () => (document.documentElement.dir === 'rtl' ? -1 : 1);

  nextBtn.addEventListener('click', () => {
    track.scrollBy({ left: getStep() * scrollDirection(), behavior: 'smooth' });
  });

  prevBtn.addEventListener('click', () => {
    track.scrollBy({ left: -getStep() * scrollDirection(), behavior: 'smooth' });
  });

  // تشغيل تلقائي
  let autoPlay = setInterval(() => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const atEnd = Math.abs(track.scrollLeft) >= maxScroll - 10;
    if (atEnd) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      track.scrollBy({ left: getStep() * scrollDirection(), behavior: 'smooth' });
    }
  }, 4500);

  // وقف التشغيل التلقائي عند لمس الجاليري
  track.addEventListener('mouseenter', () => clearInterval(autoPlay));
  track.addEventListener('mouseleave', () => {
    autoPlay = setInterval(() => {
      const maxScroll = track.scrollWidth - track.clientWidth;
      const atEnd = Math.abs(track.scrollLeft) >= maxScroll - 10;
      if (atEnd) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: getStep() * scrollDirection(), behavior: 'smooth' });
      }
    }, 4500);
  });
}

// ===== 9) نموذج التواصل =====
const form = document.getElementById('contact-form');
const statusEl = document.getElementById('form-status');

if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const response = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    if (response.ok) {
      statusEl.textContent = currentLang === 'ar' ? '✅ تم الإرسال بنجاح!' : '✅ Sent successfully!';
      statusEl.style.color = '#10b981';
      form.reset();
    } else {
      statusEl.textContent = currentLang === 'ar' ? '❌ فشل الإرسال، حاول مرة أخرى.' : '❌ Failed to send, try again.';
      statusEl.style.color = '#ef4444';
    }
  });
}