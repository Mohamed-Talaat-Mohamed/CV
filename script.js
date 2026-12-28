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

// ===== 2) أنيميشن أشرطة المهارات =====
const bars = document.querySelectorAll('.progress-bar');

const animateBars = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bar = entry.target;
      bar.style.width = bar.dataset.width + '%';
      observer.unobserve(bar);
    }
  });
};

const barObserver = new IntersectionObserver(animateBars, { threshold: 0.3 });
bars.forEach(bar => barObserver.observe(bar));

// ===== 3) زر تحميل PDF =====
document.getElementById('download-pdf').addEventListener('click', () => {
  window.print();
});

// ===== 4) ظهور الأقسام عند التمرير =====
const sections = document.querySelectorAll('.section');

sections.forEach(sec => {
  sec.style.opacity = '0';
  sec.style.transform = 'translateY(20px)';
  sec.style.transition = 'opacity .6s, transform .6s';
});

const sectionObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

sections.forEach(sec => sectionObserver.observe(sec));

// ===== 5) فتح تفاصيل المشاريع قبل الطباعة =====
window.addEventListener('beforeprint', () => {
  document.querySelectorAll('details').forEach(d => d.open = true);
});

// ===== 6) نموذج التواصل (Formspree) =====
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');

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
      status.textContent = '✅ تم الإرسال بنجاح!';
      status.style.color = 'green';
      form.reset();
    } else {
      status.textContent = '❌ فشل الإرسال، حاول مرة أخرى.';
      status.style.color = 'red';
    }
  });
}
