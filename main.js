import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  lerp: 0.1,
  wheelMultiplier: 1,
  infinite: false,
  gestureOrientation: 'vertical',
  normalizeWheel: true,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Animation Functions
const initHeroAnimations = () => {
  const video = document.querySelector('.bg-video');
  const textBg = document.querySelector('.hero-text-bg');
  const details = document.querySelector('.hero-details');
  const title = document.querySelector('.hero-title');
  const subtitle = document.querySelector('.hero-subtitle');
  const ctaGroup = document.querySelector('.hero-cta-group');
  const nav = document.querySelector('.nav');

  // Entrance
  gsap.set(video, { scale: 1.2, opacity: 0 });
  gsap.set(textBg, { scale: 0.5, opacity: 0 });
  gsap.set([title, subtitle, ctaGroup], { y: 50, opacity: 0 });
  gsap.set(nav, { y: -100, opacity: 0 });

  const tl = gsap.timeline();
  
  tl.to(video, { scale: 1.05, opacity: 1, duration: 2.5, ease: 'power2.out' })
    .to(textBg, { scale: 1, opacity: 1, duration: 2, ease: 'power2.out' }, "-=2")
    .to(title, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, "-=1.5")
    .to(subtitle, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, "-=0.8")
    .to(ctaGroup, { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }, "-=0.8")
    .to(nav, { y: 0, opacity: 1, duration: 1, ease: 'power4.out' }, "-=1.5");

  // Scroll
  gsap.to(video, {
    scale: 1,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(details, {
    y: -150,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(textBg, {
    y: -250,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: 1.2
    }
  });
};

const initProductRevealAnimations = () => {
  const section = document.querySelector('.product-reveal');
  const watch = document.querySelector('.product-reveal-watch');
  const title = document.querySelector('.product-reveal-title');
  const subtitle = document.querySelector('.product-reveal-subtitle');
  const cta = document.querySelector('.product-reveal-cta-group');
  const textBg = document.querySelector('.product-reveal-text-bg');
  const details = document.querySelector('.product-reveal-details');

  gsap.set(watch, { opacity: 0, y: 50, rotation: -5 });
  gsap.set([title, subtitle, cta], { opacity: 0, y: 30 });

  ScrollTrigger.create({
    trigger: section,
    start: "top 60%",
    animation: gsap.timeline()
      .to(watch, { opacity: 1, y: 0, rotation: 0, duration: 1.5, ease: 'power4.out' })
      .to(title, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, "-=1")
      .to(subtitle, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, "-=0.8")
      .to(cta, { opacity: 1, y: 0, duration: 1, ease: 'power3.out' }, "-=0.8"),
    toggleActions: 'play none none reverse'
  });

  gsap.to(watch, {
    rotation: 20,
    scale: 1.3,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 1.5
    }
  });

  gsap.to(details, {
    y: -150,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  gsap.to(textBg, {
    y: -250,
    ease: "none",
    scrollTrigger: {
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: 1.2
    }
  });
};

const initEthosAnimations = () => {
  const section = document.querySelector('.ethos');
  const bgImgs = document.querySelectorAll('.ethos-bg-img');

  bgImgs.forEach(bg => {
    gsap.to(bg, {
      scale: 1.1,
      yPercent: 10,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  });

  // Variant Switcher
  const btns = document.querySelectorAll('.ethos-next-btn');
  let isAnimating = false;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (isAnimating) return;
      isAnimating = true;

      const targetVariant = btn.getAttribute('data-target');
      const currentMain = document.querySelector('.ethos-main.active');
      const nextMain = document.querySelector(`.ethos-main.variant-${targetVariant}`);
      
      const currentBg = document.querySelector('.ethos-bg-img.active');
      const nextBg = document.querySelector(`.ethos-bg-img.ethos-bg-${targetVariant}`);

      // Animate out current
      const currentText = currentMain.querySelector('.ethos-text-side');
      const currentWatch = currentMain.querySelector('.ethos-watch-img');

      const tl = gsap.timeline({
        onComplete: () => {
          currentMain.classList.remove('active');
          currentBg.classList.remove('active');
          
          nextMain.classList.add('active');
          nextBg.classList.add('active');

          const nextText = nextMain.querySelector('.ethos-text-side');
          const nextWatch = nextMain.querySelector('.ethos-watch-img');

          gsap.fromTo(nextText, { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out' });
          gsap.fromTo(nextWatch, { x: 150, opacity: 0 }, { x: 0, opacity: 1, duration: 1, ease: 'power3.out', onComplete: () => isAnimating = false });
        }
      });

      tl.to(currentText, { x: -100, opacity: 0, duration: 0.8, ease: 'power3.in' })
        .to(currentWatch, { x: -150, opacity: 0, duration: 0.8, ease: 'power3.in' }, "-=0.6");
    });
  });
};

const initDismantleAnimations = () => {
  const canvas = document.getElementById('dismantle-canvas');
  if (!canvas) return;
  const context = canvas.getContext('2d');

  canvas.width = 1920;
  canvas.height = 1080;

  const frameCount = 152;
  const currentFrame = index => `/assets/photo/v3/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`;

  const images = [];
  const state = { frame: 0 };

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
  }

  // Draw initial frame once loaded
  images[0].onload = render;

  function render() {
    context.clearRect(0, 0, canvas.width, canvas.height);
    if(images[state.frame]) {
      context.drawImage(images[state.frame], 0, 0);
    }
  }

  gsap.to(state, {
    frame: frameCount - 1,
    snap: "frame",
    ease: "none",
    scrollTrigger: {
      trigger: ".dismantle",
      start: "top 40%",
      end: "bottom bottom",
      scrub: 0.5
    },
    onUpdate: render
  });

  gsap.to('.dismantle-header', {
    x: -150,
    opacity: 0,
    ease: "power2.in",
    scrollTrigger: {
      trigger: ".dismantle",
      start: "top 45%",
      end: "top 10%",
      scrub: 1
    }
  });
};

const initNavScroll = () => {
  const nav = document.querySelector('.nav');
  let lastScrollY = window.scrollY;

  lenis.on('scroll', (e) => {
    const currentScrollY = window.scrollY;
    if (currentScrollY > lastScrollY && currentScrollY > 100) {
      nav.style.transform = 'translateY(-100%)';
    } else {
      nav.style.transform = 'translateY(0)';
    }
    lastScrollY = currentScrollY;
  });
};

const initModal = () => {
  const modalBtn = document.querySelectorAll('.open-reserve-modal');
  const modalOverlay = document.getElementById('reserve-modal');
  const modalClose = document.getElementById('modal-close');

  const openModal = (e) => {
    e.preventDefault();
    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    lenis.stop();
  };

  const closeModal = () => {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
    lenis.start();
  };

  modalBtn.forEach(btn => btn.addEventListener('click', openModal));
  modalClose.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      if (targetElement) {
        lenis.scrollTo(targetElement);
      }
    });
  });
};

document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimations();
  initProductRevealAnimations();
  initEthosAnimations();
  initDismantleAnimations();
  initNavScroll();
  initModal();
});
