const footerMarkup = `
<footer class="site-footer">
  <div class="container footer-inner">
    <a class="footer-brand" href="index.html">مجله فناوری <b>آینده</b></a>
    <span>روایت فناوری‌هایی که فردا را می‌سازند.</span>
    <span class="copyright">© ۲۰۲۶</span>
  </div>
</footer>
`;

const footerContainer = document.getElementById('site-footer');

if (footerContainer) {
  footerContainer.innerHTML = footerMarkup;
}
