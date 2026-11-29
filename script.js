/**
 * DAHMANI CREATOR — PORTFOLIO CREATIVE FRONT-END SCRIPT
 * Direction Artistique Premium | Awwwards / Behance Standard
 * Designer: Dahmani Creator (Graphic Designer & Creative Designer)
 * Palette: #f7d48d (Champagne Gold) & #101a2c (Midnight Navy)
 * Tech Stack: Barba.js, GSAP 3 + ScrollTrigger, Lenis Smooth Scroll
 * Behance: https://www.behance.net/DahmaniCreator
 * Email: dahmani.creator@gmail.com
 * Year: 2026
 */

(function () {
  'use strict';

  // Check reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Project Data Store for Quick-View Modal (100% Authentiques Projets Behance de Dahmani Creator)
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
     1. LENIS SMOOTH SCROLL INTEGRATION
     ======================================================================== */
  let lenisInstance = null;

  function initLenis() {
    if (typeof window.Lenis !== 'undefined' && !prefersReducedMotion && !lenisInstance) {
      try {
        lenisInstance = new window.Lenis({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          orientation: 'vertical',
          gestureOrientation: 'vertical',
          smoothWheel: true,
          wheelMultiplier: 1.0,
          touchMultiplier: 1.5,
          infinite: false
        });

        function raf(time) {
          if (lenisInstance) lenisInstance.raf(time);
          requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        if (window.gsap && window.ScrollTrigger) {
          lenisInstance.on('scroll', window.ScrollTrigger.update);
          window.gsap.ticker.add((time) => {
            if (lenisInstance) lenisInstance.raf(time * 1000);
          });
          window.gsap.ticker.lagSmoothing(0);
        }
      } catch (err) {
        console.warn('Lenis smooth scroll fallback:', err);
      }
    }

    // Bind all in-page anchor links to smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (e) => {
        const hash = anchor.getAttribute('href');
        if (hash && hash.length > 1 && hash.startsWith('#')) {
          const target = document.querySelector(hash);
          if (target) {
            e.preventDefault();
            if (lenisInstance) {
              lenisInstance.scrollTo(target, { offset: -70, duration: 1.2 });
            } else {
              target.scrollIntoView({ behavior: 'smooth' });
            }
          }
        }
      });
    });
  }

  /* ========================================================================
     2. PRELOADER & INITIALIZATION
     ======================================================================== */
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');
  const preloaderCounter = document.getElementById('preloaderCounter');
  let preloaderDismissed = false;

  function dismissPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;

    if (preloader) {
      preloader.classList.add('preloader-hidden');
    }
    document.body.classList.add('js-loaded');

    initLenis();
    initGSAPScrollAnimations();
    initFallbackObserver();
  }

  let progress = 0;
  const preloaderInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 14) + 8;
    if (progress > 100) progress = 100;

    if (preloaderFill) preloaderFill.style.width = `${progress}%`;
    if (preloaderCounter) preloaderCounter.textContent = `${progress < 10 ? '0' + progress : progress}%`;

    if (progress >= 100) {
      clearInterval(preloaderInterval);
      setTimeout(dismissPreloader, 200);
    }
  }, 25);

  // Safety timer: Never allow preloader to block the screen for more than 750ms
  setTimeout(dismissPreloader, 750);

  /* ========================================================================
     3. DUAL MAGNETIC INTERACTIVE CURSOR
     ======================================================================== */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let ringX = mouseX;
  let ringY = mouseY;

  if (cursorDot && cursorRing && !prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    }, { passive: true });

    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .filter-btn, .service-card, .project-card-inner, .tilt-element');

    interactiveElements.forEach((el) => {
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
        document.body.classList.remove('cursor-hover');
        document.body.classList.remove('cursor-view');
        if (cursorLabel) cursorLabel.textContent = 'EXPLORER';
      });
    });

    const magneticElements = document.querySelectorAll('.magnet-elem');
    magneticElements.forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const elemCenterX = rect.left + rect.width / 2;
        const elemCenterY = rect.top + rect.height / 2;
        const deltaX = (e.clientX - elemCenterX) * 0.28;
        const deltaY = (e.clientY - elemCenterY) * 0.28;
        el.style.transform = `translate(${deltaX}px, ${deltaY}px)`;
      }, { passive: true });

      el.addEventListener('mouseleave', () => {
        el.style.transform = 'translate(0px, 0px)';
      });
    });
  }

  /* ========================================================================
     4. STICKY HEADER & SCROLLSPY
     ======================================================================== */
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  const onScroll = () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    let currentSectionId = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 140;
      const sectionHeight = section.offsetHeight;
      if (currentScrollY >= sectionTop && currentScrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id') || '';
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('data-nav') === currentSectionId) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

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
  };

  const closeMenu = () => {
    fullscreenMenu?.classList.remove('menu-open');
    menuToggle?.classList.remove('active');
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };

  menuToggle?.addEventListener('click', () => {
    if (fullscreenMenu?.classList.contains('menu-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  menuCloseBtn?.addEventListener('click', closeMenu);

  fsLinks.forEach((link) => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });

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

        projectItems.forEach((item) => {
          const itemCategory = item.getAttribute('data-category');
          if (targetFilter === 'all' || itemCategory === targetFilter) {
            item.classList.remove('filter-hidden');
            if (window.gsap) {
              window.gsap.fromTo(item, 
                { opacity: 0, y: 15 }, 
                { opacity: 1, y: 0, duration: 0.35, ease: 'power2.out' }
              );
            } else {
              item.style.opacity = '1';
              item.style.transform = 'translateY(0)';
            }
          } else {
            item.classList.add('filter-hidden');
          }
        });

        if (window.ScrollTrigger) {
          window.ScrollTrigger.refresh();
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

  const openProjectModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data || !projectModal) return;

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

    if (window.gsap) {
      window.gsap.fromTo('.modal-dialog', 
        { scale: 0.94, opacity: 0, y: 20 },
        { scale: 1, opacity: 1, y: 0, duration: 0.35, ease: 'power3.out' }
      );
    }
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('modal-active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-action="quickview"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.getAttribute('data-id');
      if (id) openProjectModal(id);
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
     8. PRE-FILL CONTACT FORM FROM SERVICE CARD
     ======================================================================== */
  const serviceLinks = document.querySelectorAll('[data-service-select]');
  const projectTypeSelect = document.getElementById('projectType');

  serviceLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const requestedService = link.getAttribute('data-service-select');
      if (projectTypeSelect && requestedService) {
        for (let i = 0; i < projectTypeSelect.options.length; i++) {
          if (projectTypeSelect.options[i].value.toLowerCase().includes(requestedService.toLowerCase())) {
            projectTypeSelect.selectedIndex = i;
            break;
          }
        }
      }
    });
  });

  /* ========================================================================
     9. EMAIL COPY TO CLIPBOARD & TOAST NOTIFICATION
     ======================================================================== */
  const btnCopyEmail = document.getElementById('btnCopyEmail');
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

  btnCopyEmail?.addEventListener('click', () => {
    const emailToCopy = 'dahmani.creator@gmail.com';
    navigator.clipboard.writeText(emailToCopy).then(() => {
      showToast('Email copié dans le presse-papier !', '✓');
      const copyTextSpan = btnCopyEmail.querySelector('.copy-text');
      if (copyTextSpan) {
        copyTextSpan.textContent = 'Copié !';
        setTimeout(() => {
          copyTextSpan.textContent = 'Copier';
        }, 2000);
      }
    }).catch(() => {
      showToast('Email : dahmani.creator@gmail.com', '✉');
    });
  });

  /* ========================================================================
     10. CONTACT FORM REAL-TIME VALIDATION
     ======================================================================== */
  const contactForm = document.getElementById('contactForm');
  const userNameInput = document.getElementById('userName');
  const userEmailInput = document.getElementById('userEmail');
  const userMessageInput = document.getElementById('userMessage');

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  const setGroupError = (groupId, hasError) => {
    const group = document.getElementById(groupId);
    if (!group) return;
    if (hasError) {
      group.classList.add('has-error');
    } else {
      group.classList.remove('has-error');
    }
  };

  userNameInput?.addEventListener('input', () => {
    if (userNameInput.value.trim().length >= 2) setGroupError('groupName', false);
  });

  userEmailInput?.addEventListener('input', () => {
    if (validateEmail(userEmailInput.value.trim())) setGroupError('groupEmail', false);
  });

  projectTypeSelect?.addEventListener('change', () => {
    if (projectTypeSelect.value) setGroupError('groupService', false);
  });

  userMessageInput?.addEventListener('input', () => {
    if (userMessageInput.value.trim().length >= 5) setGroupError('groupMessage', false);
  });

  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();

    let isValid = true;

    if (!userNameInput || userNameInput.value.trim().length < 2) {
      setGroupError('groupName', true);
      isValid = false;
    } else {
      setGroupError('groupName', false);
    }

    if (!userEmailInput || !validateEmail(userEmailInput.value.trim())) {
      setGroupError('groupEmail', true);
      isValid = false;
    } else {
      setGroupError('groupEmail', false);
    }

    if (!projectTypeSelect || !projectTypeSelect.value) {
      setGroupError('groupService', true);
      isValid = false;
    } else {
      setGroupError('groupService', false);
    }

    if (!userMessageInput || userMessageInput.value.trim().length < 5) {
      setGroupError('groupMessage', true);
      isValid = false;
    } else {
      setGroupError('groupMessage', false);
    }

    if (isValid) {
      const name = encodeURIComponent(userNameInput.value.trim());
      const email = encodeURIComponent(userEmailInput.value.trim());
      const service = encodeURIComponent(projectTypeSelect.value);
      const message = encodeURIComponent(userMessageInput.value.trim());

      showToast('Brief préparé ! Ouverture de votre client mail...', '🚀');

      const submitBtn = document.getElementById('submitBtn');
      const submitText = submitBtn?.querySelector('.submit-text');
      if (submitText) submitText.textContent = 'Envoi en cours...';

      setTimeout(() => {
        const mailtoUrl = `mailto:dahmani.creator@gmail.com?subject=Demande de projet [${service}] - ${name}&body=Nom: ${name}%0D%0AEmail: ${email}%0D%0AService: ${service}%0D%0A%0D%0AMessage:%0D%0A${message}`;
        window.location.href = mailtoUrl;

        if (submitText) submitText.textContent = 'Message envoyé !';
        contactForm.reset();

        setTimeout(() => {
          if (submitText) submitText.textContent = 'Envoyer mon message';
        }, 3000);
      }, 800);
    } else {
      showToast('Veuillez compléter les champs obligatoires.', '⚠️');
    }
  });

  /* ========================================================================
     11. 3D CARD TILT & MOUSE PARALLAX
     ======================================================================== */
  const tiltElements = document.querySelectorAll('.tilt-element');

  if (!prefersReducedMotion && window.matchMedia('(pointer: fine)').matches) {
    tiltElements.forEach((elem) => {
      elem.addEventListener('mousemove', (e) => {
        const rect = elem.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -7;
        const rotateY = ((x - centerX) / centerX) * 7;

        elem.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
      }, { passive: true });

      elem.addEventListener('mouseleave', () => {
        elem.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      });
    });

    const glowOrb1 = document.querySelector('.glow-orb-1');
    const glowOrb2 = document.querySelector('.glow-orb-2');

    window.addEventListener('mousemove', (e) => {
      const offsetX = (e.clientX - window.innerWidth / 2) * 0.03;
      const offsetY = (e.clientY - window.innerHeight / 2) * 0.03;

      if (glowOrb1) glowOrb1.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
      if (glowOrb2) glowOrb2.style.transform = `translate(${-offsetX}px, ${-offsetY}px)`;
    }, { passive: true });
  }

  /* ========================================================================
     12. GSAP & SCROLLTRIGGER ANIMATIONS
     ======================================================================== */
  function initGSAPScrollAnimations() {
    if (prefersReducedMotion) return;

    if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      // Hero Content Animation
      const heroTimeline = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.7 } });
      const statusBadge = document.querySelector('.hero-status-wrapper');
      const titleLines = document.querySelectorAll('.hero-main-title .title-line');
      const heroLead = document.querySelector('.hero-lead');
      const heroCtas = document.querySelector('.hero-cta-group');
      const heroPortrait = document.querySelector('.designer-card-frame');
      const heroMetrics = document.querySelectorAll('.hero-metrics-col .metric-card');

      if (statusBadge) heroTimeline.from(statusBadge, { y: 15, opacity: 0, duration: 0.5 }, 0);
      if (titleLines.length) heroTimeline.from(titleLines, { y: 25, opacity: 0, stagger: 0.1 }, 0.1);
      if (heroLead) heroTimeline.from(heroLead, { y: 15, opacity: 0 }, 0.25);
      if (heroCtas) heroTimeline.from(heroCtas, { y: 15, opacity: 0 }, 0.35);
      if (heroPortrait) heroTimeline.from(heroPortrait, { scale: 0.96, opacity: 0, duration: 0.8 }, 0.15);
      if (heroMetrics.length) heroTimeline.from(heroMetrics, { y: 20, opacity: 0, stagger: 0.08 }, 0.3);

      // Section Headers Reveal
      document.querySelectorAll('.section-header').forEach((header) => {
        gsap.from(header, {
          scrollTrigger: {
            trigger: header,
            start: 'top 88%',
            toggleActions: 'play none none none'
          },
          y: 25,
          opacity: 0,
          duration: 0.7,
          ease: 'power2.out'
        });
      });

      // Project Cards Stagger
      const projectCards = document.querySelectorAll('.project-card-inner');
      if (projectCards.length > 0) {
        gsap.from(projectCards, {
          scrollTrigger: {
            trigger: '.works-showcase-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 35,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out'
        });
      }

      // Services Cards Stagger
      const serviceCards = document.querySelectorAll('.service-card');
      if (serviceCards.length > 0) {
        gsap.from(serviceCards, {
          scrollTrigger: {
            trigger: '.services-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 30,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power2.out'
        });
      }

      // Software Arsenal Cards Stagger
      const softwareCards = document.querySelectorAll('.software-card');
      if (softwareCards.length > 0) {
        gsap.from(softwareCards, {
          scrollTrigger: {
            trigger: '.software-cards-list',
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 25,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power2.out'
        });
      }

      // Competencies Grid Stagger
      const compCards = document.querySelectorAll('.comp-card');
      if (compCards.length > 0) {
        gsap.from(compCards, {
          scrollTrigger: {
            trigger: '.competencies-grid',
            start: 'top 85%',
            toggleActions: 'play none none none'
          },
          y: 25,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out'
        });
      }

      // Progress bars
      const progressBars = document.querySelectorAll('.soft-progress-bar');
      ScrollTrigger.create({
        trigger: '#skills',
        start: 'top 80%',
        once: true,
        onEnter: () => {
          progressBars.forEach((bar) => {
            const level = bar.getAttribute('data-level');
            if (level) {
              gsap.to(bar, { width: level, duration: 1.2, ease: 'power2.out' });
            }
          });
        }
      });

      // Metric Counter Up Animation
      document.querySelectorAll('.stat-number').forEach((counter) => {
        const text = counter.textContent.trim();
        const numMatch = text.match(/\d+/);
        if (numMatch) {
          const targetValue = parseInt(numMatch[0], 10);
          const prefix = text.startsWith('+') ? '+' : '';
          const suffix = text.endsWith('%') ? '%' : (text.endsWith('+') ? '+' : '');

          ScrollTrigger.create({
            trigger: counter,
            start: 'top 90%',
            once: true,
            onEnter: () => {
              const obj = { val: 0 };
              gsap.to(obj, {
                val: targetValue,
                duration: 1.6,
                ease: 'power2.out',
                onUpdate: () => {
                  counter.textContent = `${prefix}${Math.floor(obj.val)}${suffix}`;
                }
              });
            }
          });
        }
      });

      ScrollTrigger.refresh();
    }
  }

  /* ========================================================================
     13. FALLBACK OBSERVER (ALWAYS ENSURES CONTENT & PROGRESS BARS DISPLAY)
     ======================================================================== */
  function initFallbackObserver() {
    const progressBars = document.querySelectorAll('.soft-progress-bar');

    if ('IntersectionObserver' in window) {
      const skillsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              progressBars.forEach((bar) => {
                const level = bar.getAttribute('data-level');
                if (level) bar.style.width = level;
              });
              skillsObserver.disconnect();
            }
          });
        },
        { threshold: 0.15 }
      );

      const skillsSection = document.getElementById('skills');
      if (skillsSection) skillsObserver.observe(skillsSection);
    } else {
      progressBars.forEach((bar) => {
        const level = bar.getAttribute('data-level');
        if (level) bar.style.width = level;
      });
    }
  }

  /* ========================================================================
     14. BARBA.JS SEAMLESS PAGE TRANSITIONS (ANCHORS PROTECTED)
     ======================================================================== */
  function initBarba() {
    if (typeof window.barba !== 'undefined' && window.barba.init && !prefersReducedMotion) {
      try {
        window.barba.init({
          prevent: ({ el, href }) => {
            // NEVER intercept in-page hash links, mailto, tel, or external links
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
              name: 'smooth-fade-transition',
              sync: true,
              leave(data) {
                if (window.gsap) {
                  return window.gsap.to(data.current.container, {
                    opacity: 0,
                    y: -15,
                    duration: 0.35,
                    ease: 'power2.in'
                  });
                }
              },
              enter(data) {
                window.scrollTo(0, 0);
                if (lenisInstance) {
                  lenisInstance.scrollTo(0, { immediate: true });
                }
                if (window.gsap) {
                  return window.gsap.from(data.next.container, {
                    opacity: 0,
                    y: 15,
                    duration: 0.5,
                    ease: 'power2.out',
                    onComplete: () => {
                      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
                    }
                  });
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
     15. BACK TO TOP BUTTON (LENIS INTEGRATED)
     ======================================================================== */
  const backToTopBtn = document.getElementById('backToTopBtn');
  backToTopBtn?.addEventListener('click', () => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { duration: 1.4 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    }
  });

  // Window load event to refresh ScrollTrigger once images/fonts are fully ready
  window.addEventListener('load', () => {
    if (window.ScrollTrigger) {
      window.ScrollTrigger.refresh();
    }
  });

})();
