/**
 * DAHMANI CREATOR — PORTFOLIO CREATIVE FRONT-END SCRIPT
 * Direction Artistique Premium | Awwwards / Behance Standard
 * Designer: Dahmani Creator (Graphic Designer & Creative Designer)
 * Palette: #f7d48d (Champagne Gold) & #101a2c (Midnight Navy)
 * Tech Stack: Barba.js, GSAP 3 + ScrollTrigger, Lenis Smooth Scroll
 * Behance: https://www.behance.net/DahmaniCreator
 * Year: 2026
 */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  // Authentic Behance Projects Store (100% genuine works by Dahmani Creator)
  const projectsData = {
    1: {
      title: "Design collaboration with Podcast Solution",
      category: "Branding & Visual Identity",
      year: "Behance",
      tools: "Photoshop, Illustrator, Graphic Overlays",
      desc: "Direction artistique et conception d'identité visuelle pour Podcast Solution : univers graphique, overlays et branding digital de contenus audio.",
      image: "assets/images/project-podcast-solution.png",
      behanceUrl: "https://www.behance.net/gallery/244312695/Design-collaboration-with-Podcast-Solution"
    },
    2: {
      title: "Design collaboration with WebeBuilder",
      category: "Branding & Web Identity",
      year: "Behance",
      tools: "Illustrator, Figma, Web Assets",
      desc: "Développement visuel et conception des composants graphiques et de marque pour la plateforme WebeBuilder.",
      image: "assets/images/project-webebuilder.png",
      behanceUrl: "https://www.behance.net/gallery/237781347/Design-collaboration-with-WebeBuilder"
    },
    3: {
      title: "Design Collaboration with Fiscal 12",
      category: "Branding & Corporate Identity",
      year: "Behance",
      tools: "Illustrator, InDesign, Photoshop",
      desc: "Création de supports graphiques professionnels, cohérence visuelle et identité corporate complète pour Fiscal 12.",
      image: "assets/images/project-fiscal12.png",
      behanceUrl: "https://www.behance.net/gallery/236970395/Design-Collaboration-with-Fiscal-12"
    },
    4: {
      title: "Whiteboard Explainer Sample",
      category: "Motion Design & Animation",
      year: "Behance",
      tools: "VideoScribe, After Effects, Premiere Pro",
      desc: "Animation vidéo explicative sur tableau blanc avec transitions fluides, titrages animés et narration visuelle dynamique.",
      image: "assets/images/project-whiteboard-explainer.png",
      behanceUrl: "https://www.behance.net/gallery/230525968/Whiteboard-Explainer-Sample-Hire-me-on-Upwork-today"
    },
    5: {
      title: "Collaborations With Travel Agency FlixTravel",
      category: "Social Media & Travel Branding",
      year: "Behance",
      tools: "Photoshop, Illustrator, Social Kits",
      desc: "Campagne visuelle complète et créations pour réseaux sociaux de l'agence de voyage internationale FlixTravel.",
      image: "assets/images/project-flixtravel.png",
      behanceUrl: "https://www.behance.net/gallery/226028475/Collaborations-With-Travel-Agency-FlixTravel"
    },
    6: {
      title: "Projects with theatrical Association",
      category: "Poster Design & Visual Identity",
      year: "Behance",
      tools: "Illustrator, Photoshop, Print Design",
      desc: "Conception d'affiches artistiques, affiches théâtrales et visuels de communication scénique et culturelle.",
      image: "assets/images/project-theatrical-association.png",
      behanceUrl: "https://www.behance.net/gallery/217930581/Projects-with-theatrical-Association"
    },
    7: {
      title: "Video Editing for Meducadeus: Acupuncture Promo",
      category: "Motion & Video Editing",
      year: "Behance",
      tools: "Adobe Premiere Pro, After Effects, Color Grading",
      desc: "Montage vidéo promotionnel, étalonnage des couleurs et intégration de motion graphics publicitaires pour Meducadeus.",
      image: "assets/images/project-meducadeus.jpg",
      behanceUrl: "https://www.behance.net/gallery/208693759/Video-Editing-for-Meducadeus-Acupuncture-Promo"
    },
    8: {
      title: "Design Collaboration with Decotis",
      category: "Branding & Visual Design",
      year: "Behance",
      tools: "Illustrator, Photoshop",
      desc: "Identité graphique et créations visuelles raffinées pour la marque Decotis.",
      image: "assets/images/project-decotis.png",
      behanceUrl: "https://www.behance.net/gallery/207383455/Design-Collaboration-with-Decotis"
    },
    9: {
      title: "Design Collaboration with Mindful Souls",
      category: "Packaging & Wellness Branding",
      year: "Behance",
      tools: "Illustrator, Photoshop, Packaging",
      desc: "Packaging produit et déclinaisons visuelles harmonieuses pour l'univers bien-être Mindful Souls.",
      image: "assets/images/project-mindful-souls.png",
      behanceUrl: "https://www.behance.net/gallery/207972877/Design-Collaboration-with-Mindful-Souls"
    },
    10: {
      title: "Design Collaboration with Foxelli Group",
      category: "Packaging & Product Design",
      year: "Behance",
      tools: "Illustrator, Photoshop, 3D Layout",
      desc: "Conception graphique d'emballages produits et visuels de présentation pour Foxelli Group.",
      image: "assets/images/project-foxelli-group.png",
      behanceUrl: "https://www.behance.net/gallery/207968925/Design-Collaboration-with-Foxelli-Group"
    },
    11: {
      title: "Volunteer Work with Intern Students: Logo Design",
      category: "Logo Design & Vector",
      year: "Behance",
      tools: "Adobe Illustrator, Vector Math",
      desc: "Création de logotypes géométriques et exploration typographique vectorielle pour des projets académiques et associatifs.",
      image: "assets/images/project-volunteer-logo.png",
      behanceUrl: "https://www.behance.net/gallery/168183127/Volunteer-Work-with-Intern-Students-Logo-Design"
    },
    12: {
      title: "Social Media Design Posts for Apprenticeship",
      category: "Social Media Design",
      year: "Behance",
      tools: "Photoshop, Figma, Illustrator",
      desc: "Série de templates et publications sociales à haute visibilité et fort impact graphique pour programmes d'apprentissage.",
      image: "assets/images/project-social-apprenticeship.png",
      behanceUrl: "https://www.behance.net/gallery/123261381/Social-Media-Design-Posts-for-Apprenticeship"
    },
    13: {
      title: "Design Collaboration with Horizon Academy",
      category: "Branding & Education",
      year: "Behance",
      tools: "Illustrator, InDesign, Photoshop",
      desc: "Univers visuel complet pour le centre de formation et d'apprentissage Horizon Academy.",
      image: "assets/images/project-horizon-academy.png",
      behanceUrl: "https://www.behance.net/gallery/200762421/Design-Collaboration-with-Horizon-Academy"
    },
    14: {
      title: "Design Collaboration with Innov'School",
      category: "Branding & Educational Identity",
      year: "Behance",
      tools: "Illustrator, Photoshop, Editorial",
      desc: "Identité de marque moderne et dynamique pour l'établissement éducatif Innov'School.",
      image: "assets/images/project-innovschool.png",
      behanceUrl: "https://www.behance.net/gallery/193095893/Design-Collaboration-with-InnovSchool"
    },
    15: {
      title: "Instagram Highlight Design Project",
      category: "Social Media & Iconography",
      year: "Behance",
      tools: "Illustrator, Vector Icon Design",
      desc: "Système d'icônes et couvertures d'Instagram Highlights personnalisées pour profil de créateur.",
      image: "assets/images/project-instagram-highlight.png",
      behanceUrl: "https://www.behance.net/gallery/123282421/Instagram-Highlight-Design-Project"
    },
    16: {
      title: "Design Collaboration with Meducol",
      category: "Branding & Corporate Identity",
      year: "Behance",
      tools: "Illustrator, Photoshop",
      desc: "Supports corporate et direction visuelle de communication pour Meducol.",
      image: "assets/images/project-meducol.png",
      behanceUrl: "https://www.behance.net/gallery/207981751/Design-Collaboration-with-Meducol"
    }
  };

  /* ========================================================================
     1. LENIS SMOOTH SCROLL & PROGRESS TRACKING
     ======================================================================== */
  let lenisInstance = null;
  const scrollProgressFill = document.getElementById('scrollProgressFill');

  function updateScrollProgress() {
    if (!scrollProgressFill) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    scrollProgressFill.style.transform = `scaleX(${ratio.toFixed(4)})`;
  }

  function initLenis() {
    if (typeof window.Lenis !== 'undefined' && !prefersReducedMotion && !lenisInstance) {
      try {
        lenisInstance = new window.Lenis({
          lerp: 0.085,
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.0,
          touchMultiplier: 1.5,
          infinite: false
        });

        if (window.gsap && window.ScrollTrigger) {
          lenisInstance.on('scroll', () => {
            window.ScrollTrigger.update();
            updateScrollProgress();
            onScrollSpy();
          });
          window.gsap.ticker.add((time) => {
            if (lenisInstance) lenisInstance.raf(time * 1000);
          });
          window.gsap.ticker.lagSmoothing(0);
        } else {
          const raf = (time) => {
            if (lenisInstance) lenisInstance.raf(time);
            updateScrollProgress();
            requestAnimationFrame(raf);
          };
          requestAnimationFrame(raf);
        }
      } catch (err) {
        console.warn('Lenis initialization fallback:', err);
      }
    }

    // Smooth anchor navigation across all sections
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const hash = anchor.getAttribute('href');
        if (!hash || hash.length <= 1) return;
        const target = document.querySelector(hash);
        if (!target) return;

        e.preventDefault();
        if (lenisInstance) {
          lenisInstance.scrollTo(target, {
            offset: -72,
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
          });
        } else {
          target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
        }
      });
    });
  }

  /* ========================================================================
     2. PRELOADER CURTAIN REVEAL & ENTRY POINT
     ======================================================================== */
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');
  const preloaderCounter = document.getElementById('preloaderCounter');
  let preloaderDismissed = false;

  function dismissPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;

    document.body.classList.add('js-loaded');

    if (preloader && window.gsap && !prefersReducedMotion) {
      window.gsap.to(preloader, {
        yPercent: -100,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.inOut',
        onComplete: () => {
          preloader.classList.add('preloader-hidden');
          preloader.style.display = 'none';
        }
      });
    } else if (preloader) {
      preloader.classList.add('preloader-hidden');
    }

    initLenis();
    initAllAnimations();
    initSkillsInteraction();
  }

  let progress = 0;
  const preloaderInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 16) + 10;
    if (progress > 100) progress = 100;

    if (preloaderFill) preloaderFill.style.width = `${progress}%`;
    if (preloaderCounter) preloaderCounter.textContent = `${progress < 10 ? '0' + progress : progress}%`;

    if (progress >= 100) {
      clearInterval(preloaderInterval);
      setTimeout(dismissPreloader, 160);
    }
  }, 22);

  // Absolute failsafe so preloader never obstructs content
  setTimeout(dismissPreloader, 700);

  /* ========================================================================
     3. DUAL MAGNETIC CURSOR, 3D TILT & MOUSE-TRACKING CARD SPOTLIGHTS
     ======================================================================== */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  if (!prefersReducedMotion && isFinePointer) {
    // A. Cursor Follower (GSAP quickTo when available, else smooth lerp)
    if (cursorDot && cursorRing) {
      if (window.gsap) {
        const dotX = window.gsap.quickTo(cursorDot, 'left', { duration: 0.08, ease: 'power2.out' });
        const dotY = window.gsap.quickTo(cursorDot, 'top', { duration: 0.08, ease: 'power2.out' });
        const ringX = window.gsap.quickTo(cursorRing, 'left', { duration: 0.28, ease: 'power3.out' });
        const ringY = window.gsap.quickTo(cursorRing, 'top', { duration: 0.28, ease: 'power3.out' });

        cursorDot.style.transform = 'translate(-50%, -50%)';
        cursorRing.style.transform = 'translate(-50%, -50%)';

        window.addEventListener('mousemove', (e) => {
          dotX(e.clientX);
          dotY(e.clientY);
          ringX(e.clientX);
          ringY(e.clientY);
        }, { passive: true });
      } else {
        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let rx = mouseX;
        let ry = mouseY;

        window.addEventListener('mousemove', (e) => {
          mouseX = e.clientX;
          mouseY = e.clientY;
          cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
        }, { passive: true });

        const loopCursor = () => {
          rx += (mouseX - rx) * 0.16;
          ry += (mouseY - ry) * 0.16;
          cursorRing.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
          requestAnimationFrame(loopCursor);
        };
        requestAnimationFrame(loopCursor);
      }

      const interactiveEls = document.querySelectorAll('a, button, .filter-btn, .service-card, .project-card-inner, .software-card, .comp-card, .contact-minimal-card, .tilt-element');
      interactiveEls.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          const customText = el.getAttribute('data-cursor-text');
          if (customText && cursorLabel) {
            cursorLabel.textContent = customText;
            document.body.classList.add('cursor-view');
          } else {
            document.body.classList.add('cursor-hover');
          }
        });
        el.addEventListener('mouseleave', () => {
          document.body.classList.remove('cursor-hover', 'cursor-view');
          if (cursorLabel) cursorLabel.textContent = 'EXPLORER';
        });
      });
    }

    // B. Silky Magnetic Pull on .magnet-elem (GSAP quickTo spring)
    document.querySelectorAll('.magnet-elem').forEach((el) => {
      if (window.gsap) {
        const xTo = window.gsap.quickTo(el, 'x', { duration: 0.45, ease: 'power3.out' });
        const yTo = window.gsap.quickTo(el, 'y', { duration: 0.45, ease: 'power3.out' });

        el.addEventListener('mousemove', (e) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
          xTo(dx);
          yTo(dy);
        }, { passive: true });

        el.addEventListener('mouseleave', () => {
          xTo(0);
          yTo(0);
        });
      }
    });

    // C. Mouse-Tracking Surface Spotlight (Screenshot Studio Card Illumination)
    const spotlightCards = document.querySelectorAll('.software-card, .comp-card, .service-card, .project-card-inner, .phil-card, .contact-minimal-card');
    spotlightCards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        card.style.setProperty('--mx', `${x.toFixed(1)}%`);
        card.style.setProperty('--my', `${y.toFixed(1)}%`);
      }, { passive: true });
    });

    // D. Smooth 3D Card Tilt & Ambient Orbs Parallax
    document.querySelectorAll('.tilt-element').forEach((elem) => {
      if (window.gsap) {
        const rotXTo = window.gsap.quickTo(elem, 'rotationX', { duration: 0.5, ease: 'power2.out' });
        const rotYTo = window.gsap.quickTo(elem, 'rotationY', { duration: 0.5, ease: 'power2.out' });
        window.gsap.set(elem, { transformPerspective: 1100 });

        elem.addEventListener('mousemove', (e) => {
          const rect = elem.getBoundingClientRect();
          const relX = (e.clientX - rect.left) / rect.width - 0.5;
          const relY = (e.clientY - rect.top) / rect.height - 0.5;
          rotXTo(relY * -8);
          rotYTo(relX * 8);
        }, { passive: true });

        elem.addEventListener('mouseleave', () => {
          rotXTo(0);
          rotYTo(0);
        });
      }
    });

    const glowOrb1 = document.querySelector('.glow-orb-1');
    const glowOrb2 = document.querySelector('.glow-orb-2');
    if (glowOrb1 || glowOrb2) {
      window.addEventListener('mousemove', (e) => {
        const offsetX = (e.clientX - window.innerWidth / 2) * 0.025;
        const offsetY = (e.clientY - window.innerHeight / 2) * 0.025;
        if (glowOrb1) glowOrb1.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
        if (glowOrb2) glowOrb2.style.transform = `translate(${-offsetX}px, ${-offsetY}px)`;
      }, { passive: true });
    }
  }

  /* ========================================================================
     4. STICKY HEADER, SCROLLSPY & SLIDING NAV PILL
     ======================================================================== */
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const navList = document.getElementById('navList');
  const navSlidingPill = document.getElementById('navSlidingPill');

  function updateSlidingPill(activeLink) {
    if (!navSlidingPill || !navList || !activeLink) return;
    const listRect = navList.getBoundingClientRect();
    const linkRect = activeLink.getBoundingClientRect();
    if (listRect.width === 0 || linkRect.width === 0) return;

    const leftOffset = linkRect.left - listRect.left;
    navSlidingPill.style.width = `${linkRect.width}px`;
    navSlidingPill.style.transform = `translateX(${leftOffset}px)`;
    navSlidingPill.style.opacity = '1';
  }

  function onScrollSpy() {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    let currentSectionId = 'home';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 160;
      const sectionHeight = section.offsetHeight;
      if (currentScrollY >= sectionTop && currentScrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id') || 'home';
      }
    });

    let activeNavLink = null;
    navLinks.forEach((link) => {
      const matches = link.getAttribute('data-nav') === currentSectionId;
      link.classList.toggle('active', matches);
      if (matches) activeNavLink = link;
    });

    if (activeNavLink) updateSlidingPill(activeNavLink);
  }

  window.addEventListener('scroll', () => {
    updateScrollProgress();
    onScrollSpy();
  }, { passive: true });

  window.addEventListener('resize', () => {
    const active = document.querySelector('.desktop-nav .nav-link.active');
    if (active) updateSlidingPill(active);
  }, { passive: true });

  setTimeout(() => {
    updateScrollProgress();
    onScrollSpy();
  }, 150);

  /* ========================================================================
     5. FULLSCREEN MENU DRAWER
     ======================================================================== */
  const menuToggle = document.getElementById('menuToggle');
  const fullscreenMenu = document.getElementById('fullscreenMenu');
  const menuCloseBtn = document.getElementById('menuCloseBtn');
  const fsLinks = document.querySelectorAll('.fs-nav-link');

  const openMenu = () => {
    fullscreenMenu?.classList.add('menu-open');
    menuToggle?.classList.add('active');
    menuToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();

    if (window.gsap && !prefersReducedMotion) {
      window.gsap.from('.fs-nav-item', {
        y: 25,
        opacity: 0,
        duration: 0.45,
        stagger: 0.05,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }
  };

  const closeMenu = () => {
    fullscreenMenu?.classList.remove('menu-open');
    menuToggle?.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
  };

  menuToggle?.addEventListener('click', () => {
    if (fullscreenMenu?.classList.contains('menu-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menuCloseBtn?.addEventListener('click', closeMenu);
  fsLinks.forEach((link) => link.addEventListener('click', closeMenu));

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && fullscreenMenu?.classList.contains('menu-open')) {
      closeMenu();
    }
  });

  /* ========================================================================
     6. DYNAMIC CATEGORY FILTERING (SELECTED WORKS)
     ======================================================================== */
  function initWorksFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectItems = document.querySelectorAll('.project-item');

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetFilter = btn.getAttribute('data-filter');

        filterButtons.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const visibleItems = [];
        projectItems.forEach((item) => {
          const itemCategory = item.getAttribute('data-category');
          if (targetFilter === 'all' || itemCategory === targetFilter) {
            item.classList.remove('filter-hidden');
            visibleItems.push(item);
          } else {
            item.classList.add('filter-hidden');
          }
        });

        if (window.gsap && !prefersReducedMotion && visibleItems.length > 0) {
          window.gsap.fromTo(
            visibleItems,
            { opacity: 0, y: 22, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.45,
              stagger: 0.05,
              ease: 'power3.out',
              clearProps: 'transform,opacity'
            }
          );
        }

        if (window.ScrollTrigger) {
          setTimeout(() => window.ScrollTrigger.refresh(), 100);
        }
      });
    });
  }
  initWorksFilter();

  /* ========================================================================
     7. PROJECT QUICK-VIEW LIGHTBOX / MODAL
     ======================================================================== */
  const projectModal = document.getElementById('projectModal');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalDesc = document.getElementById('modalDesc');
  const modalTools = document.getElementById('modalTools');
  const modalBehanceLink = document.getElementById('modalBehanceLink');
  let lastFocusedEl = null;

  const openProjectModal = (projectId, triggerEl) => {
    const data = projectsData[projectId];
    if (!data || !projectModal) return;

    lastFocusedEl = triggerEl || document.activeElement;

    if (modalImg) {
      modalImg.src = data.image;
      modalImg.alt = data.title;
    }
    if (modalTitle) modalTitle.textContent = data.title;
    if (modalCategory) modalCategory.textContent = data.category;
    if (modalDesc) modalDesc.textContent = data.desc;
    if (modalTools) modalTools.textContent = data.tools;
    if (modalBehanceLink) modalBehanceLink.href = data.behanceUrl;

    projectModal.classList.add('modal-active');
    projectModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lenisInstance) lenisInstance.stop();

    if (window.gsap && !prefersReducedMotion) {
      window.gsap.fromTo('.modal-dialog',
        { scale: 0.94, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'power3.out', clearProps: 'transform' }
      );
      window.gsap.fromTo('.modal-info-col > *',
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: 0.35, stagger: 0.05, delay: 0.08, ease: 'power2.out', clearProps: 'transform,opacity' }
      );
    }

    setTimeout(() => modalCloseBtn?.focus(), 60);
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('modal-active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lenisInstance) lenisInstance.start();
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  document.querySelectorAll('[data-action="quickview"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      if (id) openProjectModal(id, btn);
    });
  });

  modalCloseBtn?.addEventListener('click', closeProjectModal);
  modalBackdrop?.addEventListener('click', closeProjectModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal?.classList.contains('modal-active')) {
      closeProjectModal();
    }
  });

  /* ========================================================================
     8. INTERACTIVE SKILLS ARSENAL & STUDIO WORKFLOW
     ======================================================================== */
  function initSkillsInteraction() {
    const softwareCards = document.querySelectorAll('.software-card');
    if (softwareCards.length > 0) {
      softwareCards[0].classList.add('is-active');

      softwareCards.forEach((card) => {
        card.addEventListener('mouseenter', () => {
          softwareCards.forEach((c) => c.classList.remove('is-active'));
          card.classList.add('is-active');
        });
      });
    }

    const wfSteps = document.querySelectorAll('.wf-step');
    if (wfSteps.length > 0) {
      wfSteps[0].classList.add('is-active');
      wfSteps.forEach((step) => {
        step.addEventListener('mouseenter', () => {
          wfSteps.forEach((s) => s.classList.remove('is-active'));
          step.classList.add('is-active');
        });
        step.addEventListener('click', () => {
          wfSteps.forEach((s) => s.classList.remove('is-active'));
          step.classList.add('is-active');
        });
      });
    }
  }

  /* ========================================================================
     9. TOAST NOTIFICATION
     ======================================================================== */
  const toastNotification = document.getElementById('toastNotification');
  const toastMessage = document.getElementById('toastMessage');
  let toastTimer = null;

  const showToast = (message, icon = '✓') => {
    if (!toastNotification) return;
    const toastIcon = document.getElementById('toastIcon');
    if (toastIcon) toastIcon.textContent = icon;
    if (toastMessage) toastMessage.textContent = message;

    toastNotification.classList.add('toast-active');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotification.classList.remove('toast-active');
    }, 3200);
  };

  /* ========================================================================
     10. GSAP 3 + SCROLLTRIGGER LIVING MOTION ARCHITECTURE (ALL SECTIONS)
     ======================================================================== */
  let animationsInitialized = false;

  function fillSkillsProgressInstant() {
    document.querySelectorAll('.soft-progress-bar').forEach((bar) => {
      const level = bar.getAttribute('data-level');
      if (level) bar.style.width = level;
    });
  }

  function initAllAnimations() {
    if (animationsInitialized) return;
    animationsInitialized = true;

    if (prefersReducedMotion || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') {
      fillSkillsProgressInstant();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // A. HERO SECTION CHOREOGRAPHY (FOCAL ENTRANCE)
    const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });

    heroTl
      .from('.hero-status-wrapper', { y: 16, opacity: 0, duration: 0.5, clearProps: 'transform,opacity' }, 0)
      .from('.hero-main-title .title-line > span', {
        yPercent: 45,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        clearProps: 'transform,opacity'
      }, 0.08)
      .from('.hero-lead', { y: 18, opacity: 0, duration: 0.6, clearProps: 'transform,opacity' }, 0.25)
      .from('.hero-cta-group > a', {
        y: 16,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        clearProps: 'transform,opacity'
      }, 0.32)
      .from('.hero-metrics-col .metric-card', {
        y: 22,
        opacity: 0,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform,opacity'
      }, 0.36);

    // Subtle metric count-up on Hero metrics (08, 100%)
    document.querySelectorAll('.hero-metrics-col .metric-number').forEach((metricEl) => {
      const raw = metricEl.textContent.trim();
      const match = raw.match(/^(\d+)(%?)$/);
      if (match) {
        const target = parseInt(match[1], 10);
        const suffix = match[2];
        const padZero = raw.startsWith('0') && target < 10;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1.15,
          delay: 0.45,
          ease: 'power2.out',
          onUpdate: () => {
            const cur = Math.round(obj.val);
            metricEl.textContent = `${padZero && cur < 10 ? '0' + cur : cur}${suffix}`;
          }
        });
      }
    });

    heroTl
      .from('.showcase-card', {
        clipPath: 'inset(10% 0% 0% 0%)',
        y: 28,
        opacity: 0,
        duration: 0.85,
        clearProps: 'transform,opacity,clipPath'
      }, 0.25)
      .from('.satellite-badge', {
        scale: 0.85,
        opacity: 0,
        duration: 0.55,
        stagger: 0.12,
        clearProps: 'transform,opacity'
      }, 0.6);

    const heroMediaImg = document.querySelector('.hero-media-img');
    if (heroMediaImg) {
      gsap.fromTo(heroMediaImg,
        { scale: 1.06, yPercent: -3 },
        {
          scale: 1,
          yPercent: 4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-visual-showcase',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8
          }
        }
      );
    }

    // B. SECTION HEADERS & ARCHITECTURAL DIVIDERS
    document.querySelectorAll('.section-header').forEach((headerEl) => {
      const items = headerEl.querySelectorAll('.section-tag, .section-title, .section-subtitle');
      gsap.from(items, {
        immediateRender: false,
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: headerEl,
          start: 'top 90%',
          once: true
        }
      });
    });

    document.querySelectorAll('.section-padding').forEach((sec) => {
      gsap.fromTo(sec,
        { '--divider-scale': 0 },
        {
          '--divider-scale': 1,
          duration: 0.9,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 92%',
            once: true
          }
        }
      );
    });

    // C. SECTION 2 — ABOUT ME
    const designerFrame = document.querySelector('.designer-card-frame');
    const designerPortrait = document.querySelector('.designer-portrait-img');
    if (designerFrame && designerPortrait) {
      gsap.from(designerFrame, {
        immediateRender: false,
        clipPath: 'inset(12% 0% 0% 0%)',
        y: 30,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity,clipPath',
        scrollTrigger: {
          trigger: designerFrame,
          start: 'top 88%',
          once: true
        }
      });

      gsap.fromTo(designerPortrait,
        { scale: 1.07, yPercent: -3 },
        {
          scale: 1,
          yPercent: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: designerFrame,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8
          }
        }
      );
    }

    const philCards = document.querySelectorAll('.phil-card');
    if (philCards.length > 0) {
      gsap.from(philCards, {
        immediateRender: false,
        x: -24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.philosophy-cards',
          start: 'top 88%',
          once: true
        }
      });
    }

    const manifestoBox = document.querySelector('.manifesto-box');
    if (manifestoBox) {
      gsap.from(manifestoBox, {
        immediateRender: false,
        y: 22,
        opacity: 0,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: manifestoBox,
          start: 'top 90%',
          once: true
        }
      });
    }

    // D. SECTION 3 — SERVICES
    const serviceCards = document.querySelectorAll('.service-card');
    if (serviceCards.length > 0) {
      ScrollTrigger.batch(serviceCards, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: 32,
            opacity: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          });
        }
      });
    }

    // E. SECTION 4 — SELECTED WORKS
    const worksFilterBar = document.querySelector('.works-filter-bar');
    if (worksFilterBar) {
      gsap.from(worksFilterBar, {
        immediateRender: false,
        y: 18,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: worksFilterBar,
          start: 'top 92%',
          once: true
        }
      });
    }

    const projectItems = document.querySelectorAll('.project-item');
    if (projectItems.length > 0) {
      ScrollTrigger.batch(projectItems, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => {
          gsap.from(batch, {
            y: 36,
            opacity: 0,
            duration: 0.75,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity'
          });

          batch.forEach((item, idx) => {
            const mediaWrap = item.querySelector('.project-media-wrapper');
            const img = item.querySelector('.project-img');
            if (mediaWrap) {
              gsap.from(mediaWrap, {
                clipPath: 'inset(10% 0% 0% 0%)',
                duration: 0.85,
                delay: idx * 0.06,
                ease: 'power3.out',
                clearProps: 'clipPath'
              });
            }
            if (img) {
              gsap.from(img, {
                scale: 1.08,
                duration: 0.95,
                delay: idx * 0.06,
                ease: 'power3.out',
                clearProps: 'transform'
              });
            }
          });
        }
      });
    }

    // F. SECTION 5 — BEHANCE SHOWCASE
    const behanceCard = document.querySelector('.behance-master-card');
    if (behanceCard) {
      gsap.from(behanceCard, {
        immediateRender: false,
        y: 34,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: behanceCard,
          start: 'top 88%',
          once: true
        }
      });

      const previewImg = behanceCard.querySelector('.behance-preview-img');
      if (previewImg) {
        gsap.from(previewImg, {
          immediateRender: false,
          scale: 1.08,
          opacity: 0,
          duration: 0.95,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: behanceCard,
            start: 'top 85%',
            once: true
          }
        });
      }
    }

    // G. SECTION 6 — SKILLS ARSENAL
    const softwareCards = document.querySelectorAll('.software-card');
    if (softwareCards.length > 0) {
      gsap.from(softwareCards, {
        immediateRender: false,
        x: -24,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.software-cards-list',
          start: 'top 88%',
          once: true
        }
      });
    }

    const progressBars = document.querySelectorAll('.soft-progress-bar');
    const softLevels = document.querySelectorAll('.soft-level');
    ScrollTrigger.create({
      trigger: '#skills',
      start: 'top 82%',
      once: true,
      onEnter: () => {
        progressBars.forEach((bar) => {
          const level = bar.getAttribute('data-level');
          if (level) {
            gsap.to(bar, {
              width: level,
              duration: 1.35,
              ease: 'power3.out'
            });
          }
        });

        softLevels.forEach((lvlEl) => {
          const targetVal = parseInt(lvlEl.textContent, 10);
          if (!isNaN(targetVal)) {
            const obj = { val: 0 };
            gsap.to(obj, {
              val: targetVal,
              duration: 1.35,
              ease: 'power3.out',
              onUpdate: () => {
                lvlEl.textContent = `${Math.round(obj.val)}%`;
              }
            });
          }
        });
      }
    });

    const compCards = document.querySelectorAll('.comp-card');
    if (compCards.length > 0) {
      gsap.from(compCards, {
        immediateRender: false,
        y: 26,
        opacity: 0,
        duration: 0.6,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.competencies-grid',
          start: 'top 88%',
          once: true
        }
      });
    }

    const wfSteps = document.querySelectorAll('.wf-step');
    if (wfSteps.length > 0) {
      gsap.from(wfSteps, {
        immediateRender: false,
        y: 18,
        opacity: 0,
        duration: 0.55,
        stagger: 0.09,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.workflow-box',
          start: 'top 90%',
          once: true
        }
      });
    }

    // H. SECTION 7 — MINIMALIST CONTACT & SECTION 8 — FOOTER
    const contactMinimalCard = document.querySelector('.contact-minimal-card');
    if (contactMinimalCard) {
      gsap.from(contactMinimalCard, {
        immediateRender: false,
        y: 30,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.contact-minimal-wrapper',
          start: 'top 88%',
          once: true
        }
      });
    }

    const footerBrand = document.querySelector('.footer-huge-title');
    if (footerBrand) {
      gsap.from(footerBrand, {
        immediateRender: false,
        y: 35,
        opacity: 0,
        duration: 0.85,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: '.site-footer',
          start: 'top 92%',
          once: true
        }
      });
    }

    initSkillsFallbackObserver();
    ScrollTrigger.refresh();
  }

  function initSkillsFallbackObserver() {
    const progressBars = document.querySelectorAll('.soft-progress-bar');
    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            progressBars.forEach((bar) => {
              const lvl = bar.getAttribute('data-level');
              if (lvl && (!bar.style.width || bar.style.width === '0%')) {
                bar.style.width = lvl;
              }
            });
            obs.disconnect();
          }
        });
      }, { threshold: 0.1 });
      const skillsSection = document.getElementById('skills');
      if (skillsSection) obs.observe(skillsSection);
    } else {
      fillSkillsProgressInstant();
    }
  }

  /* ========================================================================
     13. BARBA.JS SEAMLESS PAGE TRANSITIONS (ANCHOR SAFE)
     ======================================================================== */
  function initBarba() {
    if (typeof window.barba !== 'undefined' && window.barba.init && !prefersReducedMotion) {
      try {
        const curtain = document.getElementById('transitionCurtain');

        window.barba.init({
          prevent: ({ href }) => {
            if (!href) return true;
            if (href.startsWith('#') || href.includes('#')) return true;
            if (href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('javascript:')) return true;
            try {
              const url = new URL(href, window.location.href);
              if (url.origin === window.location.origin && url.pathname === window.location.pathname) {
                return true;
              }
            } catch (e) {
              return true;
            }
            return false;
          },
          preventRunning: true,
          transitions: [
            {
              name: 'studio-curtain-transition',
              leave(data) {
                if (window.gsap && curtain) {
                  return window.gsap.timeline()
                    .set(curtain, { visibility: 'visible', yPercent: 100, opacity: 1 })
                    .to(curtain, { yPercent: 0, duration: 0.45, ease: 'power3.inOut' })
                    .to(data.current.container, { opacity: 0, duration: 0.25 }, '<');
                }
                if (window.gsap) {
                  return window.gsap.to(data.current.container, { opacity: 0, duration: 0.3 });
                }
              },
              enter(data) {
                window.scrollTo(0, 0);
                if (lenisInstance) lenisInstance.scrollTo(0, { immediate: true });

                if (window.gsap && curtain) {
                  return window.gsap.timeline({
                    onComplete: () => {
                      window.gsap.set(curtain, { visibility: 'hidden', opacity: 0 });
                      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
                    }
                  })
                    .from(data.next.container, { opacity: 0, y: 18, duration: 0.45, ease: 'power3.out' })
                    .to(curtain, { yPercent: -100, duration: 0.5, ease: 'power3.inOut' }, '-=0.3');
                }
                if (window.gsap) {
                  return window.gsap.from(data.next.container, { opacity: 0, duration: 0.45 });
                }
              }
            }
          ]
        });
      } catch (err) {
        console.warn('Barba.js initialization fallback:', err);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBarba);
  } else {
    initBarba();
  }

  /* ========================================================================
     14. BACK TO TOP BUTTON
     ======================================================================== */
  const backToTopBtn = document.getElementById('backToTopBtn');
  backToTopBtn?.addEventListener('click', () => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, {
        duration: 1.3,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
      });
    } else {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  });

  window.addEventListener('load', () => {
    updateScrollProgress();
    onScrollSpy();
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  });

})();
