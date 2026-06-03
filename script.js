const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");
const dropdowns = document.querySelectorAll(".dropdown");

menuToggle.addEventListener("click", () => {
  const isOpen = navPanel.classList.toggle("is-open");
  menuToggle.classList.toggle("is-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

dropdowns.forEach((dropdown) => {
  const trigger = dropdown.querySelector(".dropdown-trigger");

  trigger.addEventListener("click", () => {
    const isOpen = dropdown.classList.toggle("is-open");
    trigger.setAttribute("aria-expanded", String(isOpen));

    dropdowns.forEach((item) => {
      if (item !== dropdown) {
        item.classList.remove("is-open");
        item.querySelector(".dropdown-trigger").setAttribute("aria-expanded", "false");
      }
    });
  });
});

document.addEventListener("click", (event) => {
  if (!event.target.closest(".top-nav")) {
    navPanel.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
    dropdowns.forEach((dropdown) => {
      dropdown.classList.remove("is-open");
      dropdown.querySelector(".dropdown-trigger").setAttribute("aria-expanded", "false");
    });
  }
});

document.querySelectorAll(".nav-panel a").forEach((link) => {
  link.addEventListener("click", () => {
    navPanel.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const slides = document.querySelectorAll(".slide");
const indicators = document.querySelectorAll(".indicator");
const prevButton = document.querySelector(".carousel-btn.prev");
const nextButton = document.querySelector(".carousel-btn.next");
const playToggle = document.querySelector(".play-toggle");
let currentSlide = 0;
let isPaused = false;
let carouselTimer;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;

  slides.forEach((slide, slideIndex) => {
    slide.classList.toggle("is-active", slideIndex === currentSlide);
  });

  indicators.forEach((indicator, indicatorIndex) => {
    indicator.classList.toggle("is-active", indicatorIndex === currentSlide);
  });
}

function restartCarousel() {
  window.clearInterval(carouselTimer);

  if (!isPaused) {
    carouselTimer = window.setInterval(() => {
      showSlide(currentSlide + 1);
    }, 4000);
  }
}

prevButton.addEventListener("click", () => {
  showSlide(currentSlide - 1);
  restartCarousel();
});

nextButton.addEventListener("click", () => {
  showSlide(currentSlide + 1);
  restartCarousel();
});

indicators.forEach((indicator, index) => {
  indicator.addEventListener("click", () => {
    showSlide(index);
    restartCarousel();
  });
});

playToggle.addEventListener("click", () => {
  isPaused = !isPaused;
  playToggle.textContent = isPaused ? "继续播放" : "暂停播放";
  playToggle.setAttribute("aria-pressed", String(isPaused));
  restartCarousel();
});

restartCarousel();

const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.tab;

    tabButtons.forEach((tab) => {
      const isActive = tab === button;
      tab.classList.toggle("is-active", isActive);
      tab.setAttribute("aria-selected", String(isActive));
    });

    tabPanels.forEach((panel) => {
      panel.classList.toggle("is-active", panel.dataset.panel === target);
    });
  });
});

const form = document.querySelector(".collector-form");
const formMessage = document.querySelector(".form-message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    formMessage.textContent = "请先补全必填项，并确认邮箱格式正确。";
    formMessage.classList.remove("success");
    form.reportValidity();
    return;
  }

  const formData = new FormData(form);
  const name = formData.get("name");
  const series = formData.get("series");

  formMessage.textContent = `${name}，你的 ${series} 收藏偏好已记录。`;
  formMessage.classList.add("success");
  form.reset();
});
