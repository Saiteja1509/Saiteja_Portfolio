/* ==========================================================================
   Bespoke Portfolio Interactions - VANGALA SAITEJA
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const refreshIcons = () => {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }
  };

  // Initialize Lucide Vector Icons
  refreshIcons();

  // 1. STICKY HEADER & NAV ACTIVE LINKS TRACKER
  const header = document.getElementById('header');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main > section');

  const handleScroll = () => {
    const scrollPos = window.scrollY || document.documentElement.scrollTop;

    // Sticky navbar shadow toggle
    if (scrollPos > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Dynamic active page link indicator
    let activeSectionId = '';
    sections.forEach(section => {
      const top = section.offsetTop - 140;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        activeSectionId = id;
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${activeSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', handleScroll);
  // Trigger once on page load to set correct header states
  handleScroll();


  // 2. MOBILE NAVIGATION HAMBURGER DRAWER
  const mobileToggle = document.querySelector('.mobile-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navOverlay = document.getElementById('nav-overlay');

  if (mobileToggle && navMenu && navOverlay) {
    const toggleMenu = () => {
      const isShowing = navMenu.classList.toggle('show');
      mobileToggle.classList.toggle('active', isShowing);
      navOverlay.classList.toggle('show', isShowing);
      document.body.style.overflow = isShowing ? 'hidden' : '';
    };

    const closeMenu = () => {
      mobileToggle.classList.remove('active');
      navMenu.classList.remove('show');
      navOverlay.classList.remove('show');
      document.body.style.overflow = '';
    };

    mobileToggle.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', closeMenu);

    // Dismiss drawer when clicking individual link targets
    navLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });
  }


  // 3. PROJECT DETAIL POPUPS DATA & TEMPLATES
  const projectDetailsDb = {
    'drowsiness-detection': {
      title: "Driver Drowsiness Detection System",
      tag: "AI & ML",
      tech: ["Python", "OpenCV", "EAR Algorithm", "Computer Vision"],
      desc: "Built a real-time drowsiness detection system using Python and OpenCV, implementing the Eye Aspect Ratio (EAR) algorithm to trigger alarm alerts when drowsiness was detected.",
      bullets: [
        "Built a real-time drowsiness detection system using Python and OpenCV.",
        "Implemented Eye Aspect Ratio (EAR) algorithm.",
        "Triggered alarm alerts when drowsiness was detected."
      ],
      github: "https://github.com/Saiteja1509",
      demo: "https://github.com/Saiteja1509"
    },
    'grievance-system': {
      title: "Student Grievance Management System",
      tag: "Java & OOPs",
      tech: ["Java", "OOP Principles", "File Handling", "Data Management"],
      desc: "Developed a Java-based application to manage student complaints using OOP principles and file handling for data management.",
      bullets: [
        "Developed a Java-based application to manage student complaints.",
        "Implemented Admin and Student modules.",
        "Used OOP principles and file handling for data management."
      ],
      github: "https://github.com/Saiteja1509",
      demo: "https://github.com/Saiteja1509"
    },
    'trendifyme': {
      title: "TrendifyMe – Fashion Recommender System",
      tag: "AI & Web Technologies",
      tech: ["HTML5", "CSS3", "JavaScript", "Botpress", "AI Chatbot"],
      desc: "Developed a web-based fashion recommendation platform that provides personalized outfit suggestions based on user preferences and event requirements.",
      bullets: [
        "Developed a web-based fashion recommendation platform that provides personalized outfit suggestions based on user preferences and event requirements.",
        "Implemented a conversational AI chatbot using Botpress to collect user inputs and deliver styling recommendations.",
        "Designed and developed responsive front-end interfaces using HTML, CSS, and JavaScript."
      ],
      github: "https://github.com/Saiteja1509",
      demo: "https://github.com/Saiteja1509"
    }
  };

  const projectModal = document.getElementById('project-modal');
  const modalBody = document.getElementById('project-modal-body');
  const btnModalClose = document.getElementById('btn-modal-close');
  const modalTriggers = document.querySelectorAll('.btn-modal-trigger');

  const openProjectModal = (projectId) => {
    const data = projectDetailsDb[projectId];
    if (!data) return;

    const techTags = data.tech.map(t => `<span>${t}</span>`).join('');
    const bulletsList = data.bullets.map(b => `<li>${b}</li>`).join('');

    modalBody.innerHTML = `
      <div class="modal-header-block">
        <span class="modal-tag">${data.tag}</span>
        <h2 class="modal-title">${data.title}</h2>
        <div class="modal-tech">${techTags}</div>
      </div>
      <p class="modal-detail-desc">${data.desc}</p>
      <h3 class="modal-section-heading">Key Project Contributions:</h3>
      <ul class="modal-bullets">${bulletsList}</ul>
      <div class="modal-actions">
        <a href="${data.github}" target="_blank" rel="noopener" class="btn btn-primary">
          <i data-lucide="github"></i> Repository Code
        </a>
        <a href="${data.demo}" target="_blank" rel="noopener" class="btn btn-secondary">
          <i data-lucide="external-link"></i> Live Demo
        </a>
      </div>
    `;

    // Re-initialize Lucide Icons inside newly created modal structure
    refreshIcons();

    // Open modal overlay
    projectModal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
  };

  const closeProjectModal = () => {
    projectModal.classList.remove('show');
    document.body.style.overflow = ''; // Restore background scrolling
  };

  modalTriggers.forEach(btn => {
    btn.addEventListener('click', () => {
      const projectId = btn.getAttribute('data-project-id');
      openProjectModal(projectId);
    });
  });

  if (btnModalClose) {
    btnModalClose.addEventListener('click', closeProjectModal);
  }

  // Dismiss modal on backdrop clicks
  window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
      closeProjectModal();
    }
  });


  // 4. CONTACT FORM CLIENT-SIDE VALIDATION
  const contactForm = document.getElementById('contact-form');
  const formSuccessOverlay = document.getElementById('form-success-overlay');
  const btnSuccessClose = document.getElementById('btn-success-close');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm && submitBtn) {
    const inputName = document.getElementById('form-name');
    const inputEmail = document.getElementById('form-email');
    const inputSubject = document.getElementById('form-subject');
    const inputMessage = document.getElementById('form-message');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validateField = (inputEl, validationFn) => {
      const groupEl = inputEl.closest('.form-group');
      const isValid = validationFn(inputEl.value.trim());

      if (isValid) {
        groupEl.classList.remove('invalid');
        return true;
      } else {
        groupEl.classList.add('invalid');
        return false;
      }
    };

    // Live validation resets while typing
    inputName.addEventListener('input', () => {
      if (inputName.value.trim().length >= 2) inputName.closest('.form-group').classList.remove('invalid');
    });

    inputEmail.addEventListener('input', () => {
      if (emailRegex.test(inputEmail.value.trim())) inputEmail.closest('.form-group').classList.remove('invalid');
    });

    inputSubject.addEventListener('input', () => {
      if (inputSubject.value.trim().length > 0) inputSubject.closest('.form-group').classList.remove('invalid');
    });

    inputMessage.addEventListener('input', () => {
      if (inputMessage.value.trim().length > 0) inputMessage.closest('.form-group').classList.remove('invalid');
    });

    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const nameOk = validateField(inputName, (val) => val.length >= 2);
      const emailOk = validateField(inputEmail, (val) => emailRegex.test(val));
      const subjectOk = validateField(inputSubject, (val) => val.length > 0);
      const messageOk = validateField(inputMessage, (val) => val.length > 0);

      const formOk = nameOk && emailOk && subjectOk && messageOk;

      if (formOk) {
        const textSpan = submitBtn.querySelector('.btn-text');
        const spinnerSpan = submitBtn.querySelector('.btn-spinner');

        // Toggle sending state
        submitBtn.disabled = true;
        textSpan.style.opacity = '0.5';
        spinnerSpan.classList.remove('spinner-hidden');

        // Mock message delivery delay
        setTimeout(() => {
          submitBtn.disabled = false;
          textSpan.style.opacity = '1.0';
          spinnerSpan.classList.add('spinner-hidden');

          // Trigger Success dialog and reset form inputs
          formSuccessOverlay.classList.add('show');
          contactForm.reset();
        }, 1200);
      }
    });

    if (btnSuccessClose) {
      btnSuccessClose.addEventListener('click', () => {
        formSuccessOverlay.classList.remove('show');
      });
    }
  }


  // 5. CLIPBOARD COPY UTILITIES
  const copyButtons = document.querySelectorAll('.btn-copy');

  copyButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const copyText = btn.getAttribute('data-copy');
      
      navigator.clipboard.writeText(copyText).then(() => {
        const originalHtml = btn.innerHTML;
        // Show checked status
        btn.innerHTML = typeof lucide !== 'undefined'
          ? '<i data-lucide="check" style="color: #10b981"></i>'
          : '<span style="color: #10b981; font-size: 0.8rem; font-weight: 500;">✓</span>';
        refreshIcons();
        btn.disabled = true;

        setTimeout(() => {
          btn.innerHTML = originalHtml;
          refreshIcons();
          btn.disabled = false;
        }, 1500);
      }).catch(err => {
        console.error('Failed to copy to clipboard', err);
      });
    });
  });


  // 6. VIEWPORT SCROLL REVEAL (INTERSECTION OBSERVER)
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target); // Trigger once
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
      revealObserver.observe(el);
    });
  } else {
    // Fallback if IntersectionObserver is not supported
    revealElements.forEach(el => el.classList.add('revealed'));
  }
});
