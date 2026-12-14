
document.addEventListener("DOMContentLoaded", () => {

  // ПОДСТАНОВКА ИЗОБРАЖЕНИЙ
  // Достаточно изменить data-image в HTML на путь к своему файлу.

  document.querySelectorAll("[data-image]").forEach((element) => {
    const imagePath = element.dataset.image;

    if (!imagePath) return;

    const image = new Image();

    image.onload = () => {
      element.style.backgroundImage = `url("${imagePath}")`;
      const placeholder = element.querySelector(".placeholder-text");
      if (placeholder) placeholder.style.display = "none";
    };

    image.onerror = () => {
      console.warn("Изображение не найдено:", imagePath);
    };

    image.src = imagePath;
  });

  // МОБИЛЬНОЕ МЕНЮ

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");
  });

  document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
    });
  });

  // GSAP ANIMATIONS

  if (typeof gsap !== "undefined" &&
      typeof ScrollTrigger !== "undefined") {

    gsap.registerPlugin(ScrollTrigger);

    // Заставка загрузки

    const loaderTimeline = gsap.timeline();

    loaderTimeline
      .to(".loader-line", {
        width: "120px",
        duration: 0.8,
        ease: "power2.inOut"
      })
      .to(".loader", {
        yPercent: -100,
        duration: 1,
        ease: "power4.inOut",
        delay: 0.2
      });

    // Главный экран

    gsap.from(".hero-title", {
      y: 80,
      opacity: 0,
      duration: 1.2,
      delay: 0.8,
      ease: "power4.out"
    });

    gsap.from(".hero-description", {
      y: 30,
      opacity: 0,
      duration: 1,
      delay: 1.1
    });

    gsap.from(".hero-art", {
      scale: 0.92,
      opacity: 0,
      duration: 1.4,
      delay: 0.7,
      ease: "power3.out"
    });

    // Появление секций

    gsap.utils.toArray(".section-top, .about-content, .works-heading, .timeline-item, .contacts-content").forEach(element => {
      gsap.from(element, {
        y: 45,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          once: true
        }
      });
    });

// STACKING CARDS ANIMATION

const stackCards = gsap.utils.toArray(".stack-card");

stackCards.forEach((card, index) => {

  if (index === stackCards.length - 1) return;

  gsap.to(card.querySelector(".stack-card-inner"), {
    scale: 0.9,
    opacity: 0.65,
    ease: "none",

    scrollTrigger: {
      trigger: stackCards[index + 1],
      start: "top bottom",
      end: "top 100px",
      scrub: true
    }
  });

});

    // Анимация галереи

    gsap.utils.toArray(".gallery-item").forEach((item, index) => {
      gsap.from(item, {
        y: 80,
        opacity: 0,
        duration: 1.1,
        delay: index % 2 ? 0.15 : 0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 85%",
          once: true
        }
      });
    });

    // Параллакс фонового изображения

    gsap.to(".philosophy-bg", {
      yPercent: 15,
      ease: "none",
      scrollTrigger: {
        trigger: ".philosophy",
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

    // Появление цитаты

    gsap.from(".philosophy-content h2", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".philosophy",
        start: "top 70%",
        once: true
      }
    });

    // Большой текст в футере

    gsap.from(".contact-big", {
      x: -100,
      opacity: 0,
      duration: 1.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: ".contacts-bottom",
        start: "top 90%",
        once: true
      }
    });

  } else {

    // Запасной вариант без GSAP

    document.querySelectorAll(".loader").forEach(el => {
      el.style.display = "none";
    });

  }

});
