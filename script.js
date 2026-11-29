/**
 * DAHMANI CREATOR — PORTFOLIO CREATIVE FRONT-END SCRIPT
 * Direction Artistique Premium | Awwwards / Behance Standard
 * Designer: Dahmani Creator (Graphic Designer & Creative Designer)
 * Behance: https://www.behance.net/DahmaniCreator
 * Email: dahmani.creator@gmail.com
 * Year: 2026
 */

(function () {
  'use strict';

  // Check reduced motion preference
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Project Data Store for Quick-View Modal (Authentiques Projets Behance de Dahmani Creator)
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
     1. PRELOADER & INITIAL ANIMATION
     ======================================================================== */
  const preloader = document.getElementById('preloader');
  const preloaderFill = document.getElementById('preloaderFill');
  const preloaderCounter = document.getElementById('preloaderCounter');

  let progress = 0;
  const preloaderInterval = setInterval(() => {
    progress += Math.floor(Math.random() * 8) + 4;
    if (progress > 100) progress = 100;

    if (preloaderFill) preloaderFill.style.width = `${progress}%`;
    if (preloaderCounter) preloaderCounter.textContent = `${progress < 10 ? '0' + progress : progress}%`;

    if (progress >= 100) {
      clearInterval(preloaderInterval);
      setTimeout(() => {
        if (preloader) {
          preloader.classList.add('preloader-hidden');
          document.body.classList.add('js-loaded');
          initRevealAnimations();
        }
      }, 400);
    }
  }, 35);

  /* ========================================================================
     2. DUAL MAGNETIC INTERACTIVE CURSOR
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

    // Smooth Lerp Follower for Ring
    const renderCursor = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(renderCursor);
    };
    requestAnimationFrame(renderCursor);

    // Interactive Hover Attachments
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

    // Magnetic pull on elements with .magnet-elem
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
     3. STICKY HEADER & SCROLLSPY
     ======================================================================== */
  const header = document.getElementById('header');
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');

  const onScroll = () => {
    const currentScrollY = window.scrollY;

    // Header blur state
    if (currentScrollY > 40) {
      header?.classList.add('scrolled');
    } else {
      header?.classList.remove('scrolled');
    }

    // Scrollspy active link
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
     4. FULLSCREEN MENU DRAWER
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
     5. DYNAMIC CATEGORY FILTERING (SELECTED WORKS)
     ======================================================================== */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectItems = document.querySelectorAll('.project-item');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetFilter = btn.getAttribute('data-filter');

      // Update active state on buttons
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      // Filter project cards with smooth fade
      projectItems.forEach((item) => {
        const itemCategory = item.getAttribute('data-category');
        if (targetFilter === 'all' || itemCategory === targetFilter) {
          item.classList.remove('filter-hidden');
          item.style.opacity = '0';
          item.style.transform = 'translateY(15px)';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
          }, 30);
        } else {
          item.classList.add('filter-hidden');
        }
      });
    });
  });

  /* ========================================================================
     6. PROJECT QUICK-VIEW LIGHTBOX / MODAL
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
  };

  const closeProjectModal = () => {
    if (!projectModal) return;
    projectModal.classList.remove('modal-active');
    projectModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  // Attach quickview trigger to buttons and card media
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
     7. PRE-FILL CONTACT FORM FROM SERVICE CARD
     ======================================================================== */
  const serviceLinks = document.querySelectorAll('[data-service-select]');
  const projectTypeSelect = document.getElementById('projectType');

  serviceLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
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
     8. EMAIL COPY TO CLIPBOARD & TOAST NOTIFICATION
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
     9. CONTACT FORM REAL-TIME VALIDATION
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

    // Validate Name
    if (!userNameInput || userNameInput.value.trim().length < 2) {
      setGroupError('groupName', true);
      isValid = false;
    } else {
      setGroupError('groupName', false);
    }

    // Validate Email
    if (!userEmailInput || !validateEmail(userEmailInput.value.trim())) {
      setGroupError('groupEmail', true);
      isValid = false;
    } else {
      setGroupError('groupEmail', false);
    }

    // Validate Project Type
    if (!projectTypeSelect || !projectTypeSelect.value) {
      setGroupError('groupService', true);
      isValid = false;
    } else {
      setGroupError('groupService', false);
    }

    // Validate Message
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

      // Success notification
      showToast('Brief préparé ! Ouverture de votre client mail...', '🚀');

      const submitBtn = document.getElementById('submitBtn');
      const submitText = submitBtn?.querySelector('.submit-text');
      if (submitText) submitText.textContent = 'Envoi en cours...';

      setTimeout(() => {
        // Construct mailto link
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
     10. 3D CARD TILT & MOUSE PARALLAX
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

    // Subtle background ambient light motion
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
     11. SCROLL REVEAL (INTERSECTION OBSERVER)
     ======================================================================== */
  function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal-fade, .reveal-slide');
    const progressBars = document.querySelectorAll('.soft-progress-bar');

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // Animate skill progress bars when in viewport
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
      { threshold: 0.2 }
    );

    const skillsSection = document.getElementById('skills');
    if (skillsSection) skillsObserver.observe(skillsSection);
  }

  /* ========================================================================
     12. BACK TO TOP BUTTON
     ======================================================================== */
  const backToTopBtn = document.getElementById('backToTopBtn');
  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

})();
