// =================================================================
// Main JavaScript File
// =================================================================

document.addEventListener("DOMContentLoaded", () => {

  // =========================================
  // 1. DOM Elements & Variables (تعريف العناصر)
  // =========================================
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const scene = document.querySelector("[data-scene]");
  const heroArt = document.querySelector("[data-hero-art]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const loader = document.getElementById("page-loader");

  // =========================================
  // 2. Navigation Menu Logic (قائمة الموبايل)
  // =========================================
  function closeMenu() {
    if (!navToggle || !navMenu) return;
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open navigation menu");
    navMenu.classList.remove("is-open");
  }

  if (navToggle && navMenu) {
    // فتح وقفل القائمة
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      navMenu.classList.toggle("is-open", !isOpen);
    });

    // قفل القائمة عند الضغط على أي رابط
    navMenu.addEventListener("click", (event) => {
      if (event.target instanceof HTMLAnchorElement) {
        closeMenu();
      }
    });

    // قفل القائمة عند الضغط على زرار Escape
    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // قفل القائمة لو الشاشة كبرت
    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) {
        closeMenu();
      }
    });
  }

  // =========================================
  // 3. Hero Art 3D Hover Effect (حركة الصور مع الماوس)
  // =========================================
  if (scene && heroArt && !reduceMotion.matches) {
    scene.addEventListener("pointermove", (event) => {
      const rect = scene.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      heroArt.style.transform = `translate3d(${x * 10}px, ${y * 8}px, 0)`;
    });

    scene.addEventListener("pointerleave", () => {
      heroArt.style.transform = "";
    });
  }

  // =========================================
  // 4. Page Transitions & Loader (شاشة التحميل)
  // =========================================
  if (loader) {
    // إخفاء اللودر عند اكتمال تحميل الصفحة
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.classList.add("hidden");
      }, 300);
    });

    // إظهار اللودر عند الضغط على أي رابط للانتقال لصفحة أخرى
    const links = document.querySelectorAll("a");
    links.forEach(link => {
      link.addEventListener("click", function (e) {
        const href = this.getAttribute("href");

        // التأكد إن الرابط لصفحة تانية ومش مجرد شباك (#) أو رابط خارجي
        if (href && href !== "#" && !href.startsWith("http") && this.target !== "_blank") {
          e.preventDefault();
          loader.classList.remove("hidden");

          setTimeout(() => {
            window.location.href = href;
          }, 400);
        }
      });
    });
  }



});

/* =========================================
   Checkout Dynamic Data Handling
   ========================================= */

// 1. الدالة دي بتشتغل لما تدوس على زرار "Buy Now" في صفحة المنتجات
function goToCheckout(productName, productPrice, productImage) {
  // بنجهز البيانات عشان تتبعت في الرابط (URL)
  const params = new URLSearchParams({
    name: productName,
    price: productPrice,
    img: productImage
  });
  // بنوجه المستخدم لصفحة الشراء مع البيانات الجديدة
  window.location.href = `buy.html?${params.toString()}`;
}

// 2. الكود ده بيشتغل أول ما صفحة الشراء تفتح عشان يسحب البيانات ويحسبها
document.addEventListener("DOMContentLoaded", () => {
  // بنتأكد إننا في صفحة الشراء
  if (window.location.pathname.includes("buy.html")) {
    const params = new URLSearchParams(window.location.search);

    // سحب البيانات من الرابط
    const name = params.get('name');
    const price = parseFloat(params.get('price'));
    const img = params.get('img');

    // لو لقينا بيانات، نغير محتوى الصفحة
    if (name && price && img) {
      document.getElementById('checkout-title').textContent = name;
      document.getElementById('checkout-img').src = img;

      // الحسابات
      const taxRate = 0.10; // الضريبة 10%
      const taxAmount = price * taxRate;
      const totalAmount = price + taxAmount;

      // تحديث الأرقام في الفاتورة (بصيغة رقمين عشريين)
      document.getElementById('checkout-price').textContent = `$${price.toFixed(2)}`;
      document.getElementById('checkout-subtotal').textContent = `$${price.toFixed(2)}`;
      document.getElementById('checkout-tax').textContent = `$${taxAmount.toFixed(2)}`;
      document.getElementById('checkout-total').textContent = `$${totalAmount.toFixed(2)}`;
      document.getElementById('checkout-btn-text').textContent = `Pay $${totalAmount.toFixed(2)}`;
    }
  }
});