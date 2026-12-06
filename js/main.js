/**
 * 慢烘小築 Mellow Crumb — 主互動腳本
 * 包含：手機選單、產品分類篩選、蛋糕尺寸切換、FAQ 開合、WhatsApp 落單連結及 GTM dataLayer 事件追蹤
 */

(function () {
  "use strict";

  // TODO: 上線前請將此號碼換成你的真實 WhatsApp 商業電話（國際格式，不加 + 號及橫線）
  var WHATSAPP_NUMBER = "8526542xxxx";

  // 確保 GTM dataLayer 已初始化
  window.dataLayer = window.dataLayer || [];

  /**
   * 組合 WhatsApp wa.me 落單連結
   */
  function buildWhatsAppUrl(productName, productSize, customMessage) {
    var message;
    if (customMessage) {
      message = customMessage;
    } else if (productName) {
      var sizeText = productSize ? "（" + productSize + "）" : "";
      message = "你好 慢烘小築！我想查詢／訂購「" + productName + "」" + sizeText + "，請問邊日可以取餅？";
    } else {
      message = "你好 慢烘小築！我想查詢訂購手工蛋糕及可預訂日期。";
    }
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  /**
   * 推送 GA4 / GTM 自訂事件：whatsapp_click
   */
  function trackWhatsAppClick(linkEl) {
    var location = linkEl.getAttribute("data-wa-location") || "unknown";
    var productName = linkEl.getAttribute("data-product-name") || "general_inquiry";
    var productSize = linkEl.getAttribute("data-product-size") || "";
    var priceText = linkEl.getAttribute("data-product-price") || "";

    window.dataLayer.push({
      event: "whatsapp_click",
      button_location: location,
      product_name: productName,
      product_size: productSize,
      product_price: priceText,
      page_path: window.location.pathname,
      page_title: document.title
    });
  }

  /**
   * 綁定所有 WhatsApp 連結的動態訊息與點擊追蹤
   */
  function initWhatsAppTracking() {
    var waLinks = document.querySelectorAll('a[data-wa-order], a[href*="wa.me"]');

    waLinks.forEach(function (link) {
      var productName = link.getAttribute("data-product-name");
      var productSize = link.getAttribute("data-product-size");
      var customMsg = link.getAttribute("data-wa-message");

      if (productName || customMsg) {
        link.setAttribute("href", buildWhatsAppUrl(productName, productSize, customMsg));
      }

      link.addEventListener("click", function () {
        trackWhatsAppClick(link);
      });
    });
  }

  /**
   * 手機版漢堡選單切換
   */
  function initMobileNav() {
    var toggleBtn = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".site-nav");
    if (!toggleBtn || !nav) return;

    toggleBtn.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /**
   * 產品頁：分類篩選
   */
  function initProductFilters() {
    var filterBtns = document.querySelectorAll(".filter-btn");
    var productCards = document.querySelectorAll("[data-category]");
    if (!filterBtns.length || !productCards.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var target = btn.getAttribute("data-filter");

        filterBtns.forEach(function (b) {
          b.classList.remove("active");
        });
        btn.classList.add("active");

        productCards.forEach(function (card) {
          var category = card.getAttribute("data-category");
          if (target === "all" || category === target) {
            card.classList.remove("is-hidden");
          } else {
            card.classList.add("is-hidden");
          }
        });
      });
    });
  }

  /**
   * 產品頁：尺寸切換（同步更新價錢同 WhatsApp 落單連結）
   */
  function initSizeSelectors() {
    var cards = document.querySelectorAll(".product-card");
    if (!cards.length) return;

    cards.forEach(function (card) {
      var sizeBtns = card.querySelectorAll(".size-btn");
      var priceEl = card.querySelector(".price-value");
      var orderLink = card.querySelector("a[data-wa-order]");

      if (!sizeBtns.length || !priceEl || !orderLink) return;

      sizeBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var newSize = btn.getAttribute("data-size");
          var newPrice = btn.getAttribute("data-price");
          var productName = orderLink.getAttribute("data-product-name");

          sizeBtns.forEach(function (b) {
            b.classList.remove("active");
          });
          btn.classList.add("active");

          priceEl.textContent = newPrice;
          orderLink.setAttribute("data-product-size", newSize);
          orderLink.setAttribute("data-product-price", "HK$" + newPrice);
          orderLink.setAttribute("href", buildWhatsAppUrl(productName, newSize));
        });
      });
    });
  }

  /**
   * 產品頁：常見問題 FAQ 開合
   */
  function initFaqAccordion() {
    var faqItems = document.querySelectorAll(".faq-item");
    if (!faqItems.length) return;

    faqItems.forEach(function (item) {
      var qBtn = item.querySelector(".faq-question");
      if (!qBtn) return;

      qBtn.addEventListener("click", function () {
        var isOpen = item.classList.toggle("open");
        qBtn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initMobileNav();
    initProductFilters();
    initSizeSelectors();
    initFaqAccordion();
    initWhatsAppTracking();
  });
})();
