document.addEventListener("DOMContentLoaded", () => {
  const currentPage = document.body.dataset.page || "home";

  const headerHTML = `
    <header class="navbar">
      <div class="container nav-container">
        <a href="index.html" class="brand">
          <span class="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
            </svg>
          </span>
          <span>
            <span class="brand-name">永登工商稅務記帳士事務所</span>
            <span class="brand-sub">國家考試合格 · 永續環保財稅夥伴</span>
          </span>
        </a>
        <nav class="nav-links" id="navLinks">
          <a href="index.html" class="${currentPage === "home" ? "active" : ""}">首頁</a>
          <a href="about.html" class="${currentPage === "about" ? "active" : ""}">關於永登</a>
          <a href="services.html" class="${currentPage === "services" ? "active" : ""}">服務項目</a>
          <a href="news.html" class="${currentPage === "news" ? "active" : ""}">最新消息</a>
          <a href="contact.html" class="nav-cta ${currentPage === "contact" ? "active" : ""}">免費諮詢</a>
        </nav>
        <button class="menu-toggle" id="menuToggle" aria-label="開啟選單">
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="footer">
      <div class="container footer-grid">
        <div>
          <strong>永登工商稅務記帳士事務所</strong>
          <p>新北市泰山區明志路三段116巷2號3樓 ｜ 服務專線：0935-055856 張小姐</p>
        </div>
        <p>Copyright © 永登工商稅務記帳士事務所. All rights reserved.</p>
      </div>
    </footer>
  `;

  const headerMount = document.getElementById("siteHeader");
  const footerMount = document.getElementById("siteFooter");
  if (headerMount) headerMount.innerHTML = headerHTML;
  if (footerMount) footerMount.innerHTML = footerHTML;

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }
});
