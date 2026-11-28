(() => {
  const root = document.documentElement;
  const languageToggle = document.getElementById('languageToggle');
  const languageLabel = document.getElementById('languageLabel');
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const descriptions = {
    fa: 'فاکتوریا؛ مدیریت فاکتور، مشتری و کالا با ۵۰ قالب چاپی فارسی و ذخیره‌سازی محلی.',
    en: 'Faktoria helps independent businesses create, organize, and print invoices with 50 designs and local data storage.'
  };

  function setLanguage(language) {
    const lang = language === 'en' ? 'en' : 'fa';
    root.lang = lang;
    root.dir = lang === 'fa' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-fa][data-en]').forEach((element) => {
      const value = element.dataset[lang];
      if (element.dataset.i18nAttr) {
        element.setAttribute(element.dataset.i18nAttr, value);
      } else if (element.dataset.i18nHtml === 'true') {
        element.innerHTML = value;
      } else {
        element.textContent = value;
      }
    });
    document.title = lang === 'fa'
      ? 'فاکتوریا — مدیریت ساده و حرفه‌ای فاکتور'
      : 'Faktoria — Simple, professional invoice management';
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = descriptions[lang];
    languageLabel.textContent = lang === 'fa' ? 'EN' : 'فا';
    const nextLanguageLabel = lang === 'fa' ? 'Switch to English' : 'تغییر به فارسی';
    languageToggle.setAttribute('aria-label', nextLanguageLabel);
    languageToggle.title = nextLanguageLabel;
    try { localStorage.setItem('faktoria-site-language', lang); } catch (_) {}
  }

  function closeMenu() {
    mobileMenu.hidden = true;
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', root.lang === 'fa' ? 'باز کردن منو' : 'Open menu');
  }

  languageToggle.addEventListener('click', () => setLanguage(root.lang === 'fa' ? 'en' : 'fa'));
  menuToggle.addEventListener('click', () => {
    const opening = mobileMenu.hidden;
    mobileMenu.hidden = !opening;
    menuToggle.setAttribute('aria-expanded', String(opening));
    menuToggle.setAttribute('aria-label', opening
      ? (root.lang === 'fa' ? 'بستن منو' : 'Close menu')
      : (root.lang === 'fa' ? 'باز کردن منو' : 'Open menu'));
  });
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !mobileMenu.hidden) {
      closeMenu();
      menuToggle.focus();
    }
  });
  document.getElementById('year').textContent = String(new Date().getFullYear());

  let saved = 'fa';
  try { saved = localStorage.getItem('faktoria-site-language') || 'fa'; } catch (_) {}
  setLanguage(saved);
})();
