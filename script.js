// Initialize Lucide Icons
if (window.lucide) {
  window.lucide.createIcons();
}

// Theme Toggle (Dark by default, toggles to Light)
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

if (localStorage.getItem("cv-theme") === "light") {
  root.setAttribute("data-theme", "light");
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight = root.getAttribute("data-theme") === "light";
    if (isLight) {
      root.removeAttribute("data-theme");
      localStorage.setItem("cv-theme", "dark");
    } else {
      root.setAttribute("data-theme", "light");
      localStorage.setItem("cv-theme", "light");
    }
  });
}

// Print / Save as PDF
const printBtn = document.getElementById("printBtn");
if (printBtn) {
  printBtn.addEventListener("click", () => {
    window.print();
  });
}

// Certificate Modal
const certTrigger = document.getElementById("certTrigger");
const certModal = document.getElementById("certModal");
const closeModal = document.getElementById("closeModal");

if (certTrigger && certModal && closeModal) {
  const openModal = () => {
    certModal.classList.add("open");
    certModal.setAttribute("aria-hidden", "false");
  };

  const hideModal = () => {
    certModal.classList.remove("open");
    certModal.setAttribute("aria-hidden", "true");
  };

  certTrigger.addEventListener("click", openModal);
  certTrigger.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openModal();
    }
  });

  closeModal.addEventListener("click", hideModal);
  certModal.addEventListener("click", (e) => {
    if (e.target === certModal) hideModal();
  });
}

// Scroll Reveal
const revealEls = document.querySelectorAll(
  ".reveal, .stat-item, .timeline-item, .skill-card, .edu-card, .cert-banner"
);
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("visible");
        }, index * 60);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

revealEls.forEach((el) => observer.observe(el));

// Hero Slider
const slides = document.querySelectorAll(".hero-slide");
const dots = document.querySelectorAll(".dot");
const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");
const slideTitle = document.getElementById("slideTitle");
const slideSub = document.getElementById("slideSub");

const slideCaptions = [
  {
    title: "التميز في المحاسبة والموارد البشرية",
    sub: "حلول مالية وإدارية دقيقة وفق أنظمة السوق السعودي",
  },
  {
    title: "إدارة المنصات الحكومية والاستقدام الدولي",
    sub: "خبرة عملية في قوى، مقيم، أبشر، GOSI، والاستقدام من 10 دول",
  },
];

let currentSlide = 0;

function goToSlide(index) {
  if (!slides.length) return;
  slides[currentSlide].classList.remove("active");
  dots[currentSlide]?.classList.remove("active");
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
  dots[currentSlide]?.classList.add("active");
  if (slideTitle && slideSub && slideCaptions[currentSlide]) {
    slideTitle.textContent = slideCaptions[currentSlide].title;
    slideSub.textContent = slideCaptions[currentSlide].sub;
  }
}

if (slides.length) {
  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => goToSlide(idx));
  });

  prevSlideBtn?.addEventListener("click", () => goToSlide(currentSlide - 1));
  nextSlideBtn?.addEventListener("click", () => goToSlide(currentSlide + 1));

  setInterval(() => goToSlide(currentSlide + 1), 6000);
}

// Intro Preloader
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  if (preloader) {
    setTimeout(() => {
      preloader.classList.add("hidden");
    }, 900);
  }
});
