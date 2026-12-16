const headerMarkup = `
<header class="site-header">
  <div class="container header-inner">
    <a class="brand" href="index.html" aria-label="مجله فناوری آینده، صفحه خانه">
      <span class="brand-mark">آ</span>
      <span class="brand-name">مجله فناوری <b>آینده</b></span>
    </a>
    <button class="menu-toggle" type="button" aria-label="باز کردن منو" aria-expanded="false" aria-controls="main-navigation">☰</button>
    <nav class="main-nav" id="main-navigation" aria-label="ناوبری اصلی">
      <a class="nav-link" href="index.html">خانه</a>
      <a class="nav-link" href="ai.html">هوش مصنوعی</a>
      <a class="nav-link" href="robotics.html">رباتیک</a>
      <a class="nav-link" href="space.html">فضا</a>
      <a class="nav-link" href="foresight.html">آینده‌پژوهی</a>
    </nav>
  </div>
</header>
`;

const headerContainer = document.getElementById('site-header');

if (headerContainer) {
  headerContainer.innerHTML = headerMarkup;

  const currentPage = window.location.pathname.split('/').filter(Boolean).pop() || 'index.html';
  const navigationLinks = headerContainer.querySelectorAll('.main-nav .nav-link');

  navigationLinks.forEach((link) => {
    const linkPage = new URL(link.href, window.location.href).pathname.split('/').filter(Boolean).pop();
    if (linkPage === currentPage) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  const menuButton = headerContainer.querySelector('.menu-toggle');
  const navigation = headerContainer.querySelector('.main-nav');

  const closeMenu = () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'باز کردن منو');
    menuButton.textContent = '☰';
  };

  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('is-open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'بستن منو' : 'باز کردن منو');
    menuButton.textContent = isOpen ? '×' : '☰';
  });

  navigationLinks.forEach((link) => link.addEventListener('click', closeMenu));
}
