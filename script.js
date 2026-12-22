document.addEventListener("DOMContentLoaded", () => {
  // 手機版選單切換
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 彈窗控制
  const modal = document.getElementById("detailModal");
  const modalBadge = document.getElementById("modalBadge");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");

  const openModal = (badge, title, content) => {
    if (!modal) return;
    modalBadge.textContent = badge;
    modalTitle.textContent = title;
    modalBody.textContent = content;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  // 渲染 12 項服務
  const servicesGrid = document.getElementById("servicesGrid");
  const services = window.YDACC_SERVICES || [];
  if (servicesGrid && services.length) {
    services.forEach((svc) => {
      const card = document.createElement("article");
      card.className = "service-card";
      card.dataset.category = svc.category;
      card.innerHTML = `
        <div class="service-badge">${svc.categoryLabel}</div>
        <h3>${svc.title}</h3>
        <p>${svc.summary}</p>
        <span class="card-more">查看完整說明 →</span>
      `;
      card.addEventListener("click", () => {
        openModal(svc.categoryLabel, svc.title, svc.content);
      });
      servicesGrid.appendChild(card);
    });
  }

  // 服務項目分類篩選
  const tabButtons = document.querySelectorAll(".tab-btn");
  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;
      tabButtons.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");

      document.querySelectorAll(".service-card").forEach((card) => {
        const match = category === "all" || card.dataset.category === category;
        card.classList.toggle("hidden", !match);
      });
    });
  });

  // 渲染 5 則最新稅務消息
  const newsList = document.getElementById("newsList");
  const newsItems = window.YDACC_NEWS || [];
  if (newsList && newsItems.length) {
    newsItems.forEach((item) => {
      const article = document.createElement("article");
      article.className = "news-item";
      article.innerHTML = `
        <span class="news-tag">最新消息</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <span class="card-more">閱讀全文 →</span>
      `;
      article.addEventListener("click", () => {
        openModal("最新稅務消息", item.title, item.content);
      });
      newsList.appendChild(article);
    });
  }

  // 線上諮詢表單提示
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim();
      formFeedback.textContent = `感謝 ${name || "您"} 的預約！如需即時協助，歡迎直接撥打 0935-055856 洽張小姐。`;
      contactForm.reset();
    });
  }
});
